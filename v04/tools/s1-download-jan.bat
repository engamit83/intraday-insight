@echo off
title V04-S1-DOWNLOAD-JAN
rem V0.4: January 2027 stock-option contracts (expiry 25 Jan 2027). Read only, no orders.
cd /d %~dp0
node s1-download.mjs --top=999 --expiry=2027-01-25
echo.
echo Done - press any key to close.
pause >nul
