& {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

  $releases = if ($env:NULLSCRIPT_RELEASES) { $env:NULLSCRIPT_RELEASES } else { 'https://github.com/nullscript-lang/nullscript/releases' }
  $file = 'nullscript-setup-win32-x64.exe'
  $folder = Join-Path ([IO.Path]::GetTempPath()) ('nullscript-' + [Guid]::NewGuid())
  New-Item -ItemType Directory -Path $folder | Out-Null

  try {
    $client = New-Object Net.WebClient
    $client.DownloadFile("$releases/latest/download/VERSION", "$folder\VERSION")
    $version = (Get-Content "$folder\VERSION" -Raw).Trim()
    if ($version -notmatch '^\d+\.\d+\.\d+$') {
      throw 'The release server gave an unexpected answer. Try again later.'
    }

    Write-Host "Downloading NullScript $version"
    $client.DownloadFile("$releases/download/v$version/SHA256SUMS", "$folder\SHA256SUMS")
    $client.DownloadFile("$releases/download/v$version/$file", "$folder\$file")

    $line = Get-Content "$folder\SHA256SUMS" | Where-Object { $_.EndsWith("  $file") } | Select-Object -First 1
    $actual = (Get-FileHash "$folder\$file" -Algorithm SHA256).Hash
    if (-not $line -or $line.Split(' ')[0] -ne $actual) {
      throw 'The download does not match its checksum, so nothing was installed. Try again.'
    }

    & "$folder\$file" setup
    if ($LASTEXITCODE -ne 0) {
      throw 'The installation did not finish.'
    }
  } finally {
    Remove-Item $folder -Recurse -Force -ErrorAction SilentlyContinue
  }
}
