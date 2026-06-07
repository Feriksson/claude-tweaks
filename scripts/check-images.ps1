Add-Type -AssemblyName System.Drawing

$files = @(
  "C:\Users\ampz\Desktop\Repos personales\claude-tweaks -dev\media\sample1.png",
  "C:\Users\ampz\Desktop\Repos personales\claude-tweaks -dev\media\sample2.png"
)

foreach ($f in $files) {
  if (-not (Test-Path $f)) { Write-Host "MISSING: $f"; continue }
  $img = [System.Drawing.Image]::FromFile($f)
  $size = [math]::Round((Get-Item $f).Length / 1KB, 2)
  Write-Host "$([System.IO.Path]::GetFileName($f)): $($img.Width)x$($img.Height) - $size KB"
  $img.Dispose()
}
