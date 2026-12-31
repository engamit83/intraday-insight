Set sh = CreateObject("WScript.Shell")
d = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
sh.Run "cmd /c cd /d """ & d & """ && node start-check.mjs >> ..\data\live\start-check-console.log 2>&1", 0, True
