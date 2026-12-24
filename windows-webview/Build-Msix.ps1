$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$repo = Split-Path $root -Parent
$stage = Join-Path $repo 'msix-stage'
$output = Join-Path $repo 'msix-output'
if (Test-Path $stage) { throw 'Staging directory already exists.' }
if (Test-Path $output) { throw 'Output directory already exists.' }
New-Item -ItemType Directory -Path $stage, $output | Out-Null
& dotnet publish (Join-Path $root 'Await.csproj') -c Release -r win-x64 --self-contained true -o $stage
if ($LASTEXITCODE -ne 0) { throw 'dotnet publish failed' }
Copy-Item (Join-Path $root 'AppxManifest.xml') $stage
Copy-Item (Join-Path $root 'Assets') $stage -Recurse
$web = Join-Path $stage 'web\await-follow-up-tracker'
New-Item -ItemType Directory -Path $web -Force | Out-Null
Copy-Item (Join-Path $repo 'await-mobile\dist\*') $web -Recurse -Force
if (!(Test-Path (Join-Path $web 'index.html')) -or !(Test-Path (Join-Path $web 'sw.js'))) {
  throw 'The production web export is missing.'
}
if (!(Test-Path (Join-Path $stage 'Await.exe'))) { throw 'Executable missing.' }
$sdk = Get-ChildItem 'C:\Program Files (x86)\Windows Kits\10\bin' -Directory |
  Where-Object { Test-Path (Join-Path $_.FullName 'x64\makeappx.exe') } |
  Sort-Object { [version]$_.Name } -Descending | Select-Object -First 1
if (!$sdk) { throw 'Windows SDK MakeAppx not found.' }
$makeappx = Join-Path $sdk.FullName 'x64\makeappx.exe'
$package = Join-Path $output 'Await_1.0.1.0_x64.msix'
& $makeappx pack /d $stage /p $package /v
if ($LASTEXITCODE -ne 0) { throw 'MakeAppx pack failed.' }
$check = Join-Path $repo 'msix-check'
& $makeappx unpack /p $package /d $check /v
if ($LASTEXITCODE -ne 0) { throw 'MakeAppx validation failed.' }
[xml]$manifest = Get-Content (Join-Path $check 'AppxManifest.xml')
if ($manifest.Package.Identity.Name -ne 'AevonDigital.Awaitfollowuptracker' -or
    $manifest.Package.Identity.Publisher -ne 'CN=23A40B74-4451-4EDB-917F-1B0885185012' -or
    $manifest.Package.Properties.DisplayName -ne 'Await follow up tracker') {
  throw 'Package identity mismatch.'
}
if (!(Test-Path (Join-Path $check 'Await.exe')) -or
    !(Test-Path (Join-Path $check 'web\await-follow-up-tracker\index.html'))) {
  throw 'Unpacked package is missing app content.'
}
Get-FileHash $package -Algorithm SHA256 | Format-List
