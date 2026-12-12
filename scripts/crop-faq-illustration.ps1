Add-Type -AssemblyName System.Drawing
$path = "C:\Users\HP\.cursor\projects\c-studiopatron-app\assets\image-466a2e8c-2790-490a-b620-c1881bd045d0.png"
$src = [System.Drawing.Image]::FromFile($path)
Write-Output ("W=" + $src.Width + " H=" + $src.Height)
$src.Dispose()
