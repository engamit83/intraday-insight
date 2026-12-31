@echo off
title V04-R10-PAST
rem V0.4: the 10 rules on past days (about 4 minutes) + the candle check for 29 and 30 Dec. Prices only, no orders.
cd /d %~dp0
echo Working, about 5 minutes. Please keep this window open...
node r10-past.mjs > ..\data\s1\r10-past-console.log 2>&1
cd ..\app
node s1-rules10.mjs --day=2026-12-29 > ..\data\live\r10-check-2026-12-29.txt 2>&1
node s1-rules10.mjs --day=2026-12-30 > ..\data\live\r10-check-2026-12-30.txt 2>&1
node s1-rules10.mjs --day=2026-12-31 > ..\data\live\r10-check-2026-12-31.txt 2>&1
echo Done - you can close this window.
pause >nul
