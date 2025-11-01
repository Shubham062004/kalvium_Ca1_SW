assests folder

This folder currently contains 5 placeholder files named `screenshot1.png` .. `screenshot5.png`.

What I did
- Created the `assests` directory (named according to your request).
- Added five placeholder files to reserve the screenshot filenames.

How to replace the placeholders with your real screenshots (PowerShell)

Copy the last 5 modified files from a source directory (for example your Pictures folder) into this `assests` folder:

```powershell
$src = 'C:\Users\shubh\Pictures'  # change to the folder containing your screenshots
$dst = 'C:\Users\shubh\OneDrive\Desktop\kalvium_Ca1_SW\assests'
Get-ChildItem -Path $src -File | Sort-Object LastWriteTime -Descending | Select-Object -First 5 | ForEach-Object { Copy-Item $_.FullName -Destination $dst }
```

If you want to move (not copy) the files instead of copying, replace `Copy-Item` with `Move-Item`.

If your screenshots are in another folder, update `$src` accordingly.

Notes
- The placeholder files are text files with `.png` extension so you can see them in the repo; replace them with proper binary PNGs (copying will overwrite them).
- If you intended the folder name to be `assets` (common spelling), tell me and I can rename it and move files.

Added placeholders
-------------------
I also created placeholders for the following filenames per your request:

- `screenshot226.png`
- `screenshot227.png`
- `screenshot228.png`
- `screenshot229.png`
- `screenshot230.png`

PowerShell: copy those specific files from a source folder (example)

```powershell
$src = 'C:\Users\shubh\Pictures'  # change to the folder containing your screenshots
$dst = 'C:\Users\shubh\OneDrive\Desktop\kalvium_Ca1_SW\assests'
@('screenshot226.png','screenshot227.png','screenshot228.png','screenshot229.png','screenshot230.png') | ForEach-Object {
	$srcPath = Join-Path $src $_
	if (Test-Path $srcPath) { Copy-Item $srcPath -Destination $dst } else { Write-Host "Not found: $srcPath" }
}
```

That snippet copies only the five filenames above from `$src` into this `assests` folder and reports any missing files.
