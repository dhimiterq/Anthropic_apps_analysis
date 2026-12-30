# Post-update / periodic safety check. Run any time; matches each line against the expected SAFE state.
$ErrorActionPreference='SilentlyContinue'
function chk($label,$actual,$expect){ $ok = "$actual" -eq "$expect"; "{0}  {1}  (expect {2})" -f $(if($ok){'[OK]  '}else{'[!!]  '}),$label,$expect }
"--- Cowork VM service ---"
$s=Get-Service CoworkVMService -EA SilentlyContinue
if($s){ chk "service state" $s.Status "Stopped"; chk "StartType" $s.StartType "Disabled" } else { "[OK]  CoworkVMService not installed" }
"[i] after every Microsoft Store / self-update, the updater CAN re-enable it -> re-run: Set-Service CoworkVMService -StartupType Disabled; Stop-Service CoworkVMService -Force  (elevated)"
"--- umber-finch footprint ---"
$f=@(Get-ChildItem "$env:APPDATA\Claude" -Filter "umber-finch*" -EA SilentlyContinue) + @(Get-ChildItem "$env:APPDATA\Claude" -Filter "ant-device-registry*" -EA SilentlyContinue)
if($f){ "[!!] artifacts found:"; $f|%{"     "+$_.FullName} } else { "[OK]  no umber-finch/device-registry artifacts" }
$h=Get-FileHash "$env:LOCALAPPDATA\Programs\Claude\resources\umber-finch.bin" -Algorithm SHA256 -EA SilentlyContinue
if(-not $h){ $h=Get-ChildItem "$env:ProgramFiles\WindowsApps" -Recurse -Filter umber-finch.bin -EA SilentlyContinue | Select -First 1 | %{ Get-FileHash $_.FullName -Algorithm SHA256 } }
if($h){ chk "umber-finch.bin sha256 (baseline 12/2026)" $h.Hash "9F95CF5235891C154B92B2AB55AFCE0BC15E7EC924621AA1D5CCE6FA2F3A3A08" }
"--- web device-check schedule (glistening_summit) ---"
$ls="$env:APPDATA\Claude\Local Storage\leveldb"
$hit=@(Get-ChildItem $ls -EA SilentlyContinue | %{ if((Select-String -Path $_.FullName -Pattern 'cai_glistening_summit' -Quiet -EA SilentlyContinue)){$_.Name} })
if($hit){ "[!!] glistening_summit schedule present in: $($hit -join ', ') -> web device check IS enrolled for this profile (see hardening: -Pii scrub, or leave app signed out)" } else { "[OK]  no glistening_summit schedule" }
"--- browser native host ---"
$nk=@('HKCU:\Software\Google\Chrome\NativeMessagingHosts','HKLM:\Software\Google\Chrome\NativeMessagingHosts')
foreach($k in $nk){ Get-ChildItem $k -EA SilentlyContinue | %{ $p=(Get-ItemProperty ($k+'\'+$_.PSChildName) -EA SilentlyContinue).'(default)'; if($p -match 'claude|anthropic'){ "[!!] native host: $($_.PSChildName) -> $p" } } }
"[OK]  native-host scan done (no [!!] lines above = clean)"
