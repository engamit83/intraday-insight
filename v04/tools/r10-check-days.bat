@echo off
title V04-R10-CHECK
rem V0.4: 10 rules on 29 + 30 Dec again, with yesterday's candle and option candles from Zerodha itself. Prices only, no orders.
cd /d %~dp0..\app
node s1-rules10.mjs --day=2026-12-29 > ..\data\live\r10-check-2026-12-29.txt 2>&1
node s1-rules10.mjs --day=2026-12-30 > ..\data\live\r10-check-2026-12-30.txt 2>&1
