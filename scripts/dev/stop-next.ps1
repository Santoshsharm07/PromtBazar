$connections = Get-NetTCPConnection -LocalPort 3000,3001 -ErrorAction SilentlyContinue
if (-not $connections) {
  Write-Host "No Next.js dev server found on 3000/3001."
  exit 0
}

$pids = $connections | Select-Object -ExpandProperty OwningProcess -Unique
foreach ($pidValue in $pids) {
  Write-Host "Stopping PID $pidValue"
  Stop-Process -Id $pidValue -Force
}
