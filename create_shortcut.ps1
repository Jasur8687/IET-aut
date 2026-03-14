$WshShell = New-Object -ComObject WScript.Shell
$desktop = [Environment]::GetFolderPath('Desktop')
$lnkPath = Join-Path $desktop 'TGUK.lnk'
$batPath = Join-Path $PSScriptRoot 'START_ALL.bat'
$Shortcut = $WshShell.CreateShortcut($lnkPath)
$Shortcut.TargetPath = $batPath
$Shortcut.WorkingDirectory = $PSScriptRoot
$Shortcut.Save()
Write-Host 'Shortcut created on Desktop!'
