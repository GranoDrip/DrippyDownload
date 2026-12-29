# DripDownload

Applicazione desktop per Windows che permette di scaricare video e audio da YouTube in modo semplice e senza alcuna configurazione esterna.

## Come funziona

L'eseguibile **DripDownload.exe** è autonomo (*standalone*): non richiede l'installazione manuale di programmi o librerie aggiuntive.

1. **Avvio**: al primo avvio, l'app estrae automaticamente i componenti necessari (`yt-dlp.exe` e `ffmpeg.exe`) nella cartella dati utente (`%AppData%\DripDownload\bin\`).
2. **Incolla il link**: inserisci l'URL del video YouTube nella barra principale.
3. **Scegli il formato**:
   * **Video (MP4)**: scarica il video nella migliore qualità disponibile e lo salva in `.mp4`.
   * **Audio (MP3)**: estrae la sola traccia audio, la converte in `.mp3` tramite FFmpeg e rimuove il file temporaneo.
4. **Scarica**: clicca il pulsante di download (o premi `Invio`), seleziona la cartella di destinazione e attendi il completamento monitorando la barra di avanzamento.

## Note

* I file scaricati vengono salvati con il titolo originale del video nella cartella scelta.
* È necessaria una connessione internet attiva per effettuare i download.
* Per gli aggiornamenti di compatibilità con YouTube è sufficiente ricompilare l'eseguibile con una versione aggiornata di `yt-dlp.exe`.
