# kalvium_Ca1_SW

A small Node.js workspace containing several utility functions, demo/test scripts, and placeholder screenshot assets.

## What is in this repository

- `functions.js` — collection of utility functions exported for reuse:
  - `formatTextToTitleCase(input)` — convert a string to Title Case (first letter of each word uppercase, rest lowercase).
  - `isValidPositiveNumber(input)` — returns `true` for positive finite numbers (> 0); accepts numeric strings.
  - `filterEvenNumbers(arr)` — returns a new array containing only even numbers (coerces numeric strings, ignores non-finite values).
  - `formatDateToMMDDYYYY(date)` — formats a `Date` object into `MMDDYYYY` (returns empty string for invalid input).
- Test/demo scripts:
  - `test_isValid.js` — tests `isValidPositiveNumber` with several inputs.
  - `test_filterEven.js` — tests `filterEvenNumbers` with sample arrays.
  - `test_formatDate.js` — tests `formatDateToMMDDYYYY` with sample dates.
- `assests/` — placeholder folder containing screenshot files (see note on spelling below):
  - Text Foramtter - Screenshot 226
  - Number Validator - Screenshot 228
  - Array Filter - Screenshot 229
  - Data Formatter - Screenshot 230
## Quick start

Requirements: Node.js (v14+ recommended).

Run the demo/test scripts with Node from the repository root (PowerShell examples shown):

```powershell
# Run the functions demo in functions.js (it prints examples)
node .\functions.js

# Run individual tests
node .\test_isValid.js
node .\test_filterEven.js
node .\test_formatDate.js

# Start the minimal server and POST text to /format
node .\server.js
# then in another shell: curl -X POST -d "hello   world" http://localhost:3000/format
```

## Usage examples (programmatic)

Require the utilities in your own Node script:

```javascript
const { formatTextToTitleCase, isValidPositiveNumber, filterEvenNumbers, formatDateToMMDDYYYY } = require('./functions.js');

console.log(formatTextToTitleCase('hello WORLD'));
console.log(isValidPositiveNumber('3.14'));
console.log(filterEvenNumbers([1,2,3,4,'6']));
console.log(formatDateToMMDDYYYY(new Date()));
```

## Assets folder (`assests`)

I created a folder named `assests/` (to match your request) with placeholder files. If you meant the more common spelling `assets/`, I can rename it.

Placeholders included:

- `screenshot1.png` .. `screenshot5.png`
- `screenshot226.png` .. `screenshot230.png`

To replace placeholders with your real screenshots (PowerShell examples):

Copy the last 5 modified files from a source directory (for example your Pictures folder) into this `assests` folder:

```powershell
$src = 'C:\Users\shubh\Pictures'  # change to the folder containing your screenshots
$dst = 'C:\Users\shubh\OneDrive\Desktop\kalvium_Ca1_SW\assests'
Get-ChildItem -Path $src -File | Sort-Object LastWriteTime -Descending | Select-Object -First 5 | ForEach-Object { Copy-Item $_.FullName -Destination $dst }
```

Or copy specific filenames (226–230):

```powershell
$src = 'C:\Users\shubh\Pictures'  # change as needed
$dst = 'C:\Users\shubh\OneDrive\Desktop\kalvium_Ca1_SW\assests'
@('screenshot226.png','screenshot227.png','screenshot228.png','screenshot229.png','screenshot230.png') | ForEach-Object {
  $srcPath = Join-Path $src $_
  if (Test-Path $srcPath) { Copy-Item $srcPath -Destination $dst } else { Write-Host "Not found: $srcPath" }
}
```

Notes:
- The placeholder files in the repo are text placeholders with `.png` extensions; copying real PNGs into the folder will overwrite them with binary images.

## Development notes

- I committed utility code and simple test scripts — no package.json or test runner is configured. If you want automated tests with Mocha/Jest and an npm test script, I can add that.

## Commit history

Recent work added:

- Utility functions (`functions.js`) and demo/test scripts.
- `server.js` with a small HTTP POST demo.
- `assests/` folder and placeholder screenshots.

## License & author

Add your preferred license file (e.g., MIT) if you want to publish this project. Author: Shubham (repo owner).

If you'd like any of the files renamed, expanded into full binaries, or wired with tests/CI, tell me what to change and I'll make a follow-up commit.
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
