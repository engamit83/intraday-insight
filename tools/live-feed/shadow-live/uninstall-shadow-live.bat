@echo off
REM UNDO of install-shadow-live.bat: deletes the Windows task "V0-ShadowLive" (nothing else).
schtasks /delete /tn "V0-ShadowLive" /f
timeout /t 5 >nul
