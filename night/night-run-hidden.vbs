Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c cd /d D:\intraday\intraday-insight\night && node night-shutdown.mjs", 0, False
