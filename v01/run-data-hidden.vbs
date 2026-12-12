Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c cd /d D:\intraday\intraday-insight\v01 && node discovery\fetch\fo-archive.mjs 120", 0, False
