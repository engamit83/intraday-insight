@echo off
title V04-S1-DOWNLOAD
rem V0.4 S1: saves Zerodha 1-minute candles (09:14-09:40) of stock options + stocks. RECORD ONLY, no orders. Needs todays Zerodha login (kite-login.bat).
cd /d %~dp0
node s1-download.mjs --top=999 %*
echo.
echo Done - Claude reads v04\data\s1\...\progress.log. Press any key to close.
pause >nul
