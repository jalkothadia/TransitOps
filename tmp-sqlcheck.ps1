Get-Process sqlservr -ErrorAction SilentlyContinue | Select-Object Id, ProcessName, Path | Format-List
Write-Host '---'
$ids = @(Get-Process sqlservr -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Id)
if ($ids.Count -eq 0) {
  Write-Host 'No sqlservr process found'
} else {
  Get-NetTCPConnection -State Listen | Where-Object { $ids -contains $_.OwningProcess } | Select-Object LocalAddress, LocalPort, OwningProcess, State | Format-Table -AutoSize
}
Write-Host '---'
Get-ChildItem 'HKLM:\SOFTWARE\Microsoft\Microsoft SQL Server\MSSQL16.SQLEXPRESS\MSSQLServer\SuperSocketNetLib\Tcp' | ForEach-Object {
  Write-Host "Key: $($_.Name)"
  Get-ItemProperty -LiteralPath $_.PSPath | Select-Object Enabled, IPAddress, TcpPort, TcpDynamicPorts | Format-List
}
