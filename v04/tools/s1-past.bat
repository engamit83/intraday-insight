@echo off
title V04-S1-PAST-TEST
rem V0.4 S1 past-data paper test on 1-minute candles (hint only). No network, no orders. Report: v04\data\s1\EXPIRY\past\s1-past-report.txt
cd /d %~dp0
node s1-past.mjs %*
echo.
echo Done - press any key to close.
pause >nul
