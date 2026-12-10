Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c cd /d D:\intraday\intraday-insight\v01\app && node alpha1\rss-night.mjs", 0, False
