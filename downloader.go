package main

import (
	"bufio"
	_ "embed"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strconv"
	"syscall"

	"github.com/wailsapp/wails/v3/pkg/application"
)

//go:embed bin/yt-dlp.exe
var embeddedYtDlp []byte

//go:embed bin/ffmpeg.exe
var embeddedFfmpeg []byte

type DownloaderService struct {
	app *application.App
}

// Estrae yt-dlp.exe e ffmpeg.exe in %AppData%\DripDownload\bin se mancano
func ensureBinaries() (string, string, error) {
	configDir, err := os.UserConfigDir()
	if err != nil {
		return "", "", err
	}

	binDir := filepath.Join(configDir, "DripDownload", "bin")
	if err := os.MkdirAll(binDir, 0755); err != nil {
		return "", "", err
	}

	ytDlpPath := filepath.Join(binDir, "yt-dlp.exe")
	ffmpegPath := filepath.Join(binDir, "ffmpeg.exe")

	if _, err := os.Stat(ytDlpPath); os.IsNotExist(err) {
		if err := os.WriteFile(ytDlpPath, embeddedYtDlp, 0755); err != nil {
			return "", "", err
		}
	}

	if _, err := os.Stat(ffmpegPath); os.IsNotExist(err) {
		if err := os.WriteFile(ffmpegPath, embeddedFfmpeg, 0755); err != nil {
			return "", "", err
		}
	}

	return ytDlpPath, ffmpegPath, nil
}

// Apre la finestra nativa per scegliere la cartella di destinazione
func (d *DownloaderService) SelectFolder() (string, error) {
	app := d.app
	if app == nil {
		app = application.Get()
	}
	dir, err := app.Dialog.OpenFile().
		SetTitle("Scegli la cartella di download").
		CanChooseDirectories(true).
		CanChooseFiles(false).
		PromptForSingleSelection()
	if err != nil {
		return "", err
	}
	return dir, nil
}

// Scarica il video (MP4) o audio (MP3) nella cartella scelta usando i binari incorporati
func (d *DownloaderService) Download(url string, format string, outputDir string) (string, error) {
	if url == "" {
		return "", fmt.Errorf("URL vuoto")
	}
	if outputDir == "" {
		return "", fmt.Errorf("cartella non selezionata")
	}

	app := d.app
	if app == nil {
		app = application.Get()
	}

	ytDlpPath, ffmpegPath, err := ensureBinaries()
	if err != nil {
		return "", fmt.Errorf("errore estrazione strumenti: %w", err)
	}

	outputTemplate := filepath.Join(outputDir, "%(title)s.%(ext)s")
	args := []string{
		"--newline",
		"--no-warnings",
		"--ffmpeg-location", filepath.Dir(ffmpegPath),
	}

	switch format {
	case "mp3":
		args = append(args, "-x", "--audio-format", "mp3", "-o", outputTemplate, url)
	default: // mp4
		args = append(args, "-f", "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/b", "-o", outputTemplate, url)
	}

	cmd := exec.Command(ytDlpPath, args...)
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}

	stdout, err := cmd.StdoutPipe()
	if err != nil {
		return "", err
	}
	cmd.Stderr = cmd.Stdout

	if err := cmd.Start(); err != nil {
		return "", err
	}

	var lastLine string
	progressRe := regexp.MustCompile(`(\d+(?:\.\d+)?)%`)
	scanner := bufio.NewScanner(stdout)
	for scanner.Scan() {
		line := scanner.Text()
		lastLine = line
		if matches := progressRe.FindStringSubmatch(line); len(matches) > 1 {
			if pct, err := strconv.ParseFloat(matches[1], 64); err == nil {
				app.Event.Emit("download:progress", pct)
			}
		}
	}

	if err := cmd.Wait(); err != nil {
		return "", fmt.Errorf("errore durante il download: %w (%s)", err, lastLine)
	}

	app.Event.Emit("download:progress", 100.0)
	return "Download completato!", nil
}
