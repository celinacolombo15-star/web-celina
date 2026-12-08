# Servidor local mínimo para previsualizar el sitio (solo desarrollo).
$raiz = Split-Path -Parent $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8080/")
$listener.Start()
Write-Host "Sirviendo $raiz en http://localhost:8080/"
$tipos = @{ ".html"="text/html; charset=utf-8"; ".css"="text/css; charset=utf-8"; ".js"="text/javascript; charset=utf-8"; ".jpg"="image/jpeg"; ".jpeg"="image/jpeg"; ".png"="image/png"; ".webp"="image/webp"; ".svg"="image/svg+xml" }
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $ruta = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart("/"))
  if ($ruta -eq "") { $ruta = "index.html" }
  $archivo = Join-Path $raiz $ruta
  $res = $ctx.Response
  if ((Test-Path $archivo -PathType Leaf) -and ((Resolve-Path $archivo).Path.StartsWith($raiz))) {
    $ext = [IO.Path]::GetExtension($archivo).ToLower()
    $res.ContentType = if ($tipos[$ext]) { $tipos[$ext] } else { "application/octet-stream" }
    $bytes = [IO.File]::ReadAllBytes($archivo)
    $res.ContentLength64 = $bytes.Length
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $res.StatusCode = 404
  }
  $res.Close()
}
