$ErrorActionPreference = "Stop"

$brave = "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"
$port = 9222

if (-not (Test-Path $brave)) {
  Write-Error "Brave not found at $brave"
  exit 1
}

$running = Get-Process -Name "brave" -ErrorAction SilentlyContinue
if ($running) {
  Write-Host "Brave is running. Closing all instances first..." -ForegroundColor Yellow
  $running | Stop-Process -Force
  Start-Sleep -Seconds 2
}

Write-Host "Launching Brave with debugging port $port..." -ForegroundColor Cyan
Start-Process -FilePath $brave -ArgumentList "--remote-debugging-port=$port"

Start-Sleep -Seconds 3

try {
  $resp = Invoke-RestMethod -Uri "http://localhost:$port/json/version" -TimeoutSec 5
  Write-Host ""
  Write-Host "Brave debugging port READY:" -ForegroundColor Green
  Write-Host "  Browser: $($resp.Browser)"
  Write-Host "  WebSocket: $($resp.webSocketDebuggerUrl)"
  Write-Host ""
  Write-Host "Now restart Claude Code so Playwright MCP picks up the new config." -ForegroundColor Yellow
} catch {
  Write-Warning "Could not reach localhost:$port — Brave may still be starting. Wait a few seconds and check http://localhost:$port/json/version in a browser."
}
