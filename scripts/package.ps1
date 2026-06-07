$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content (Join-Path $root "manifest.json") -Raw | ConvertFrom-Json
$version = $manifest.version
$name = ($manifest.name -replace '\s+', '-').ToLower()

$stageDir = Join-Path $root ".package-stage"
$zipPath = Join-Path $root "$name-v$version.zip"

if (Test-Path $stageDir) { Remove-Item -Recurse -Force $stageDir }
if (Test-Path $zipPath)  { Remove-Item -Force $zipPath }

New-Item -ItemType Directory -Path $stageDir | Out-Null

$include = @("manifest.json", "content.js", "panel.css", "icons")
foreach ($item in $include) {
    $src = Join-Path $root $item
    if (Test-Path $src) {
        Copy-Item $src -Destination $stageDir -Recurse
        Write-Host "Staged: $item"
    } else {
        Write-Warning "Missing: $item"
    }
}

Compress-Archive -Path (Join-Path $stageDir "*") -DestinationPath $zipPath -CompressionLevel Optimal
Remove-Item -Recurse -Force $stageDir

Write-Host ""
Write-Host "Package ready: $zipPath"
Write-Host "Size: $([math]::Round((Get-Item $zipPath).Length / 1KB, 2)) KB"
