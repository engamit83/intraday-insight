# Night shutdown (owner 8 Dec 23:19)
After 22:00 the laptop is shut down only when ALL three chats have finished their night work and nothing is pending.
- Each chat (V0, V0.1, V0.2) writes an empty file here when its LAST work of the night is done and nothing else is scheduled before the next morning:
  `done-v0-YYYY-MM-DD`, `done-v01-YYYY-MM-DD`, `done-v02-YYYY-MM-DD` (date = that evening's date).
- Windows task "Night-Shutdown" runs night-shutdown.mjs every 15 min from 22:00 to 05:00 (hidden). Any marker missing -> it waits.
- All three present -> 5-minute warning, then shutdown. Cancel: Run -> `shutdown /a`. Log: night-shutdown.log.
- If a chat never writes its marker, the laptop simply stays on (safe default).
- Remove the task: double-click v02\app\uninstall-night-shutdown.bat.
