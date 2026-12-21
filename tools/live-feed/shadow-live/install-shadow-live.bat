@echo off
REM install-shadow-live.bat - creates the Windows task "V0-ShadowLive": weekdays 09:05 (also runs later if the laptop was off at 09:05).
REM UNDO = double-click uninstall-shadow-live.bat (deletes only this task). Nothing else is changed.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$a=New-ScheduledTaskAction -Execute 'cmd.exe' -Argument '/c start \"\" /min \"%~dp0shadow-live-start.bat\"'; $t=New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday,Tuesday,Wednesday,Thursday,Friday -At 09:05; $s=New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 8); Register-ScheduledTask -TaskName 'V0-ShadowLive' -Action $a -Trigger $t -Settings $s -Force | Out-Null; if(Get-ScheduledTask -TaskName 'V0-ShadowLive' -ErrorAction SilentlyContinue){'V0-ShadowLive task installed (weekdays 09:05)'}else{'FAILED to install the task'}" > "%~dp0install-result.txt" 2>&1
type "%~dp0install-result.txt"
timeout /t 5 >nul
