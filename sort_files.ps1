git ls-tree -r --name-only HEAD | Where-Object { $_ -notmatch 'node_modules' } | ForEach-Object {
    $file = $_
    $time = git log -1 --format="%ct" -- $file
    Write-Output "$time $file"
} | Sort-Object -Descending | ForEach-Object {
    $_.Split(' ')[1]
} | Out-File -FilePath sorted_files.txt
