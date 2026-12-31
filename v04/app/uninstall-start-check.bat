@echo off
rem Undo of the start check. The old task V04-S1-Live (08:50) stays as it is.
schtasks /delete /f /tn "V04-Start-Check"
pause
