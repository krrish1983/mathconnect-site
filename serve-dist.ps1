param(
  [int]$Port = 5173,
  [string]$Root = $(Join-Path $PSScriptRoot "dist")
)

Add-Type -AssemblyName System.Net.HttpListener

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "Serving $Root on $prefix"

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".htm"  = "text/html; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".mjs"  = "application/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".ico"  = "image/x-icon"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".svg"  = "image/svg+xml"
  ".json" = "application/json; charset=utf-8"
  ".map"  = "application/json; charset=utf-8"
  ".txt"  = "text/plain; charset=utf-8"
  ".woff" = "font/woff"
  ".woff2"= "font/woff2"
  ".ttf"  = "font/ttf"
  ".eot"  = "application/vnd.ms-fontobject"
  ".otf"  = "font/otf"
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    $path = [Uri]::UnescapeDataString($req.Url.AbsolutePath.TrimStart('/'))
    if ($path -eq "" -or $path.EndsWith("/")) { $path = $path + "index.html" }

    $file = Join-Path $Root $path

    if (Test-Path $file -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($file).ToLower()
      $res.ContentType = $mime[$ext]
      if (-not $res.ContentType) { $res.ContentType = "application/octet-stream" }

      $bytes = [IO.File]::ReadAllBytes($file)
      $res.StatusCode = 200
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      # SPA fallback for client-side routes
      if ($req.Headers["Accept"] -like "*text/html*") {
        $index = Join-Path $Root "index.html"
        if (Test-Path $index) {
          $bytes = [IO.File]::ReadAllBytes($index)
          $res.StatusCode = 200
          $res.ContentType = "text/html; charset=utf-8"
          $res.ContentLength64 = $bytes.Length
          $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
          $res.StatusCode = 404
        }
      } else {
        $res.StatusCode = 404
      }
    }

    $res.OutputStream.Close()
  }
}
finally {
  $listener.Stop()
  $listener.Close()
}
