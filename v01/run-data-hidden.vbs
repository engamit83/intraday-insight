Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c cd /d D:\intraday\intraday-insight\v01 && node discovery\fetch\route-probe.mjs & node discovery\fetch\fo-archive.mjs 120 & node discovery\fetch\fo-compact.mjs & node discovery\fetch\archive-fetch.mjs 150 & node discovery\fetch\opt-compact.mjs & node discovery\fetch\archive-compact.mjs & node discovery\fetch\rss-probe.mjs", 0, False
