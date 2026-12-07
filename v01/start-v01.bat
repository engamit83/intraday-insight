@echo off
REM V0.1 - separate app (Copilot = Research Director). PAPER ONLY, record-only shadows. Does NOT touch V0.
REM Double-click once; leave the window open (minimised). It runs every trading day by itself. Close the window = V0.1 stops.
title V0.1 (Copilot) - Alpha1 + exit shadows - paper only
cd /d "%~dp0app"
set V0_DIR=D:\intraday\live-feed
:again
node run-v01.mjs
timeout /t 30 /nobreak >nul
goto again
