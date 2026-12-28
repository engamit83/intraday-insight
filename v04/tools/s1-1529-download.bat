@echo off
title V04-S1-1529-DOWNLOAD
rem V0.4: yesterday-15:29 candles for the S1 FINAL gap filter. Read only, no orders.
cd /d %~dp0
node s1-1529-download.mjs %*
echo.
echo Done - press any key to close.
pause >nul
