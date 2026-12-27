@echo off
title V04 CONNECTION TEST
cd /d %~dp0
node s1-live.mjs --test-connect
echo.
echo Done. Press any key to close.
pause >nul
