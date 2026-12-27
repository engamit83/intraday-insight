@echo off
title V04 INSTALL
rem Creates the user-level Windows task V04-S1-Live: Mon-Fri 08:50, runs the V0.4 S1 recorder hidden. Undo = uninstall-v04-live.bat
schtasks /create /f /tn "V04-S1-Live" /sc weekly /d MON,TUE,WED,THU,FRI /st 08:50 /tr "wscript.exe \"%~dp0run-hidden.vbs\""
schtasks /query /tn "V04-S1-Live" > "%~dp0install-result.txt" 2>&1
echo.
echo Done. Press any key to close.
pause >nul
