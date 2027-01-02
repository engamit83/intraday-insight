# setup-watchdog-late.ps1 - run by setup-watchdog-late.bat (31 Dec 2026). Same task, same program (feed-watchdog.bat), same 5-minute check.
# Only the clock triggers change: a new start every 15 minutes 09:00-15:15 (each repeats every 5 min), so a laptop switched on late joins at the next quarter hour.
# UNDO = double-click setup-watchdog-before-late.bat (puts the old single 09:00 trigger back). The old task is also saved in logs\watchdog-task-before-late.xml.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$days = 'Monday','Tuesday','Wednesday','Thursday','Friday'
$name = 'IntradayFeed-Watchdog'
$test = 'IntradayFeed-LateTest'
$testLog = Join-Path $PSScriptRoot 'logs\watchdog-late-test.txt'
try {
  $xml = 'logs\watchdog-task-before-late.xml'
  if (-not (Test-Path $xml)) { Export-ScheduledTask -TaskName $name | Out-File $xml -Encoding unicode; 'old task saved: ' + $xml }
  $rep = (New-ScheduledTaskTrigger -Once -At '09:00' -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Minutes 14)).Repetition
  $trg = @()
  for ($m = 540; $m -le 915; $m += 15) {
    $t = New-ScheduledTaskTrigger -Weekly -DaysOfWeek $days -At ('{0:00}:{1:00}' -f [math]::Floor($m / 60), ($m % 60))
    $t.Repetition = $rep
    $trg += $t
  }
  $set = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -MultipleInstances IgnoreNew
  $act = New-ScheduledTaskAction -Execute (Join-Path $PSScriptRoot 'feed-watchdog.bat')
  Register-ScheduledTask -TaskName $name -Action $act -Trigger $trg -Settings $set -Force | Out-Null
  $i = Get-ScheduledTask -TaskName $name
  'watchdog installed: ' + $i.State + ', triggers ' + $i.Triggers.Count + ', repeat ' + $i.Triggers[0].Repetition.Interval + ' for ' + $i.Triggers[0].Repetition.Duration
  'next run: ' + (Get-ScheduledTaskInfo -TaskName $name).NextRunTime.ToString('yyyy-MM-dd HH:mm')
  # LATE-START TEST (harmless, own temporary task): first start already missed 20 minutes ago, second start in 1-2 minutes. It must run without help.
  $now = Get-Date
  $a = New-ScheduledTaskTrigger -Weekly -DaysOfWeek $now.DayOfWeek -At $now.AddMinutes(-20).ToString('HH:mm')
  $b = New-ScheduledTaskTrigger -Weekly -DaysOfWeek $now.DayOfWeek -At $now.AddMinutes(2).ToString('HH:mm')
  $ta = New-ScheduledTaskAction -Execute 'cmd.exe' -Argument ('/c echo %date% %time% late test ran>> "' + $testLog + '"')
  Register-ScheduledTask -TaskName $test -Action $ta -Trigger @($a, $b) -Settings $set -Force | Out-Null
  Start-Sleep -Seconds 150
  if (Test-Path $testLog) { 'late test: OK - ' + (Get-Content $testLog | Select-Object -Last 1) } else { 'late test: FAILED - did not run' }
  Unregister-ScheduledTask -TaskName $test -Confirm:$false
  'test task removed'
  # 2 Jan: send the reasons 'why not traded' of the last days to the app once (read-only copy of sip-state; the daily uploader does it by itself from Monday)
  Push-Location 'D:\intraday\intraday-insight\shadow-live'
  foreach ($d in '2026-12-29','2026-12-30','2026-12-31','2027-01-01') { $ErrorActionPreference = 'Continue'; node v0-trades-upload.mjs --day $d --once 2>&1 | Out-Null; 'reasons sent ' + $d + ' exit ' + $LASTEXITCODE }
  Pop-Location
} catch { 'FAILED: ' + $_.Exception.Message }
'finished ' + (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
