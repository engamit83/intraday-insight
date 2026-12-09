Set sh = CreateObject("WScript.Shell")
sh.Run "cmd /c cd /d D:\intraday\intraday-insight\v01\app && set V0_DIR=D:\intraday\live-feed&& node run-v01.mjs >> logs\supervisor-console.txt 2>&1", 0, False
