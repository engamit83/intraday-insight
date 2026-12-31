@echo off
REM setup-watchdog.bat - run ONCE. Creates the Windows task "IntradayFeed-Watchdog": every 5 minutes, weekdays 09:00-15:25,
REM runs feed-watchdog.bat (starts or restarts the feed if it is not running; does nothing on holidays/weekends).
REM 31 Dec: the old task had ONE start at 09:00; a laptop switched on after 09:00 missed it and the watchdog never ran that day.
REM Now it has 26 starts (09:00, 09:15 ... 15:15), each repeating at +5 and +10 minutes, so a late laptop is covered within 15 minutes.
REM If creating it fails, the old task stays as it was.
REM Undo: run setup-watchdog-before-late.bat (the old single 09:00 start). Remove completely: schtasks /Delete /TN "IntradayFeed-Watchdog" /F
cd /d "%~dp0"
if not exist logs mkdir logs
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $a = New-ScheduledTaskAction -Execute '%~dp0feed-watchdog.bat'; $rep = (New-ScheduledTaskTrigger -Once -At '09:00' -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Minutes 14)).Repetition; $tr = 0..25 | ForEach-Object { $t = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday,Tuesday,Wednesday,Thursday,Friday -At ([datetime]'09:00').AddMinutes(15 * $_); $t.Repetition = $rep; $t }; $s = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable; Register-ScheduledTask -TaskName 'IntradayFeed-Watchdog' -Action $a -Trigger $tr -Settings $s -Force -ErrorAction Stop | Out-Null; $k = Get-ScheduledTask -TaskName 'IntradayFeed-Watchdog'; 'task OK, starts per day: ' + $k.Triggers.Count + ' (must be 26), next run: ' + ($k | Get-ScheduledTaskInfo).NextRunTime } catch { 'FAILED, old task kept: ' + $_.Exception.Message }" > logs\setup-watchdog.txt 2>&1
type logs\setup-watchdog.txt
echo.
echo Done - Claude reads logs\setup-watchdog.txt. Press any key to close.
pause >nul
