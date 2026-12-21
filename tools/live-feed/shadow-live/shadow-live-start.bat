@echo off
REM shadow-live-start.bat - V0 shadows on live ticks (owner 21 Dec 10:34). Started by the Windows task "V0-ShadowLive" at 09:05 on weekdays.
REM Reads the live feed files READ-ONLY; never touches the live engine. Output: shadow-DAY.json / shadow-DAY.log in this folder.
REM Weekend / NSE holiday -> exits by itself. Safe to double-click (a second copy stops itself).
cd /d "%~dp0"
title V0-SHADOW-LIVE
node shadow-live.mjs >> "shadow-live-console.txt" 2>&1
