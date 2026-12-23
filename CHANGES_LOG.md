# Phase 2 Streamline Revision — Changes Log

> **Branch:** `streamline-revision`
> **Scope:** File moves (`git mv`), runtime/fixture path updates (`// [CHANGED]:`), file header blocks, concise inline `//` comments, and `// [CHECK MANUALLY]:` tags.

---

## (a) All File Moves (`49` files moved via `git mv`)

### Active Track B Specs (`25` files)

| # | Old Path | New Path |
|---|---|---|
| 1 | `tests/old/pwlocators.spec.ts` | `tests/01-locators/pwlocators.spec.ts` |
| 2 | `tests/old/csslocators.spec.ts` | `tests/01-locators/csslocators.spec.ts` |
| 3 | `tests/old/Demo.spec.ts` | `tests/01-locators/Demo.spec.ts` |
| 4 | `tests/New/058_lab_assertions.spec.ts` | `tests/02-assertions-and-waits/058_lab_assertions.spec.ts` |
| 5 | `tests/New/059_soft_vs_hard_Assertion.spec.ts` | `tests/02-assertions-and-waits/059_soft_vs_hard_Assertion.spec.ts` |
| 6 | `tests/New/060_demo_auto_waiting.spec.ts` | `tests/02-assertions-and-waits/060_demo_auto_waiting.spec.ts` |
| 7 | `tests/old/1PwInputActions.spec.ts` | `tests/03-forms-and-dropdowns/1PwInputActions.spec.ts` |
| 8 | `tests/old/1pwRadio.spec.ts` | `tests/03-forms-and-dropdowns/1pwRadio.spec.ts` |
| 9 | `tests/old/1PwDropdownsStatic.spec.ts` | `tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts` |
| 10 | `tests/old/1PwDropdownsDynamic.spec.ts` | `tests/03-forms-and-dropdowns/1PwDropdownsDynamic.spec.ts` |
| 11 | `tests/old/1PwArrayMethods.spec.ts` | `tests/04-collections-and-webtables/1PwArrayMethods.spec.ts` |
| 12 | `tests/old/1PwWebtables.spec.ts` | `tests/04-collections-and-webtables/1PwWebtables.spec.ts` |
| 13 | `tests/old/1PwWebtables.Pagination.spec.ts` | `tests/04-collections-and-webtables/1PwWebtables.Pagination.spec.ts` |
| 14 | `tests/old/1PwDatePicker.spec.ts` | `tests/05-datepickers/1PwDatePicker.spec.ts` |
| 15 | `tests/old/1PWMouse_Keyboard.spec.ts` | `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` |
| 16 | `tests/old/2PWclass.spec.ts` | `tests/06-mouse-keyboard-and-scroll/2PWclass.spec.ts` |
| 17 | `tests/old/Scroll.spec.ts` | `tests/06-mouse-keyboard-and-scroll/Scroll.spec.ts` |
| 18 | `tests/old/1PWDialogueAlertBox.spec.ts` | `tests/07-dialogs-frames-and-shadow-dom/1PWDialogueAlertBox.spec.ts` |
| 19 | `tests/old/1PWFrames.spec.ts` | `tests/07-dialogs-frames-and-shadow-dom/1PWFrames.spec.ts` |
| 20 | `tests/old/ShadowDOM.spec.ts` | `tests/07-dialogs-frames-and-shadow-dom/ShadowDOM.spec.ts` |
| 21 | `tests/old/1PWmultipleTabs.spec.ts` | `tests/08-tabs-auth-and-emulation/1PWmultipleTabs.spec.ts` |
| 22 | `tests/old/1PWEmulation.spec.ts` | `tests/08-tabs-auth-and-emulation/1PWEmulation.spec.ts` |
| 23 | `tests/old/1PWfileUploadDownload.spec.ts` | `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` |
| 24 | `tests/old/1PWGroups_Tags_Annotation.spec.ts` | `tests/10-groups-tags-and-annotations/1PWGroups_Tags_Annotation.spec.ts` |
| 25 | `tests/old/DataDriven_Parallel.spec.ts` | `tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts` |

### Archived WIP Spec (`1` file)

| # | Old Path | New Path |
|---|---|---|
| 26 | `tests/old/1PwWebtables.dynamic.spec.ts` | `_archive/1PwWebtables.dynamic.spec.ts` |

### Supporting Files: `testdata/` (`3`), `assets/uploads/` (`4`), `notes/` (`4`), `_archive/screenshots/` (`12`)

| # | Old Path | New Path |
|---|---|---|
| 27 | `tests/Upload/data.json` | `testdata/data.json` |
| 28 | `tests/Upload/login_credentials.csv` | `testdata/login_credentials.csv` |
| 29 | `tests/Upload/login_credentials.xlsx` | `testdata/login_credentials.xlsx` |
| 30 | `tests/Upload/1776709958335.pdf` | `assets/uploads/1776709958335.pdf` |
| 31 | `tests/Upload/Declaration Form _ DCEIPB.pdf` | `assets/uploads/Declaration Form _ DCEIPB.pdf` |
| 32 | `tests/Upload/ketNotes.jpeg` | `assets/uploads/ketNotes.jpeg` |
| 33 | `tests/Upload/notes123.jpeg` | `assets/uploads/notes123.jpeg` |
| 34 | `tests/Upload/PW_TS_methods.txt` | `notes/PW_TS_methods.txt` |
| 35 | `tests/Upload/PW_notes_Udemy.txt` | `notes/PW_notes_Udemy.txt` |
| 36 | `tests/Upload/Interview_samples.txt` | `notes/Interview_samples.txt` |
| 37 | `tests/Upload/API.txt` | `notes/API.txt` |
| 38 | `tests/Download/screenshots/invaliduser@example.com.png` | `_archive/screenshots/invaliduser@example.com.png` |
| 39 | `tests/Download/screenshots/test1.png` | `_archive/screenshots/test1.png` |
| 40 | `tests/Download/screenshots/test2.png` | `_archive/screenshots/test2.png` |
| 41 | `tests/Download/screenshots/test3.png` | `_archive/screenshots/test3.png` |
| 42 | `tests/Download/screenshots/validuser@example.com.png` | `_archive/screenshots/validuser@example.com.png` |
| 43 | `tests/Download/screenshots/vicky2411@gmail.com.png` | `_archive/screenshots/vicky2411@gmail.com.png` |
| 44 | `tests/Additional/Download/screenshots/input2.png` | `_archive/screenshots/input2.png` |
| 45 | `tests/Additional/Download/screenshots/input3.png` | `_archive/screenshots/input3.png` |
| 46 | `tests/Additional/Download/screenshots/pageFor_Whey.png` | `_archive/screenshots/pageFor_Whey.png` |
| 47 | `tests/Additional/Download/screenshots/pageFor_creatine.png` | `_archive/screenshots/pageFor_creatine.png` |
| 48 | `tests/Additional/Download/screenshots/pageFor_electrolytes.png` | `_archive/screenshots/pageFor_electrolytes.png` |
| 49 | `tests/Additional/Download/screenshots/pageFor_multivitamins.png` | `_archive/screenshots/pageFor_multivitamins.png` |

**Cleanup:** Removed leftover empty directories via `rmdir`: `tests/old`, `tests/New`, `tests/Upload`, `tests/Download/screenshots`, `tests/Download`, `tests/Additional/Download/screenshots`, `tests/Additional/Download`, `tests/Additional`.
**Untouched Config/CI (`6` files):** `.github/workflows/playwright.yml`, `.gitignore`, `package.json`, `package-lock.json`, `playwright.config.ts`, `tsconfig.json`.

---

## (b) Every Modified Executable Code Line (`24` lines across `4` files)

Every line below is preceded by `// [CHANGED]: ...` in the source file.

| File | Current Line | Before | After | Reason |
|---|---|---|---|---|
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 32 | `await page.screenshot({path:'tests/Download/screenshots/test1.png'})` | `await page.screenshot({path:'test-results/screenshots/test1.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 65 | `await page.screenshot({path:'tests/Download/screenshots/test1.png'})    })` | `await page.screenshot({path:'test-results/screenshots/test1.png'})    })` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 84 | `await drop.screenshot({path:'tests/Download/screenshots/test3.png'})` | `await drop.screenshot({path:'test-results/screenshots/test3.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 93 | `await page.screenshot({path:'tests/Download/screenshots/test1.png'})` | `await page.screenshot({path:'test-results/screenshots/test1.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 102 | `await page.screenshot({path:'tests/Download/screenshots/test1.png'})` | `await page.screenshot({path:'test-results/screenshots/test1.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 110 | `await page.screenshot({path:'tests/Download/screenshots/test2.png'})` | `await page.screenshot({path:'test-results/screenshots/test2.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 145 | `await page.screenshot({path:'tests/Download/screenshots/test1.png'})` | `await page.screenshot({path:'test-results/screenshots/test1.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 153 | `await page.screenshot({path:'tests/Download/screenshots/test2.png'})` | `await page.screenshot({path:'test-results/screenshots/test2.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 163 | `await page.screenshot({path:'tests/Download/screenshots/test1.png'})` | `await page.screenshot({path:'test-results/screenshots/test1.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts` | 171 | `await page.screenshot({path:'tests/Download/screenshots/test2.png'})` | `await page.screenshot({path:'test-results/screenshots/test2.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/2PWclass.spec.ts` | 91 | `await page.screenshot({path:'tests/Additional/Download/screenshots/input2.png'})` | `await page.screenshot({path:'test-results/screenshots/input2.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/06-mouse-keyboard-and-scroll/2PWclass.spec.ts` | 114 | `await page.screenshot({path:'tests/Additional/Download/screenshots/input3.png'})` | `await page.screenshot({path:'test-results/screenshots/input3.png'})` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` | 29 | `await singleLocation.setInputFiles('tests/Additional/Uploads/1776709958335.pdf')` | `await singleLocation.setInputFiles('assets/uploads/1776709958335.pdf')` | Point to moved upload asset & fix broken `Additional/Uploads` path |
| `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` | 42 | `'tests/Additional/Uploads/1776709958335.pdf'` | `'assets/uploads/1776709958335.pdf'` | Point to moved upload asset & fix broken path |
| `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` | 43 | `'tests/Additional/Uploads/Declaration Form _ DCEIPB.pdf'` | `'assets/uploads/Declaration Form _ DCEIPB.pdf'` | Point to moved upload asset & fix broken path |
| `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` | 44 | `'tests/Additional/Uploads/ketNotes.jpeg'` | `'assets/uploads/ketNotes.jpeg'` | Point to moved upload asset & fix broken path |
| `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` | 45 | `'tests/Additional/Uploads/notes123.jpeg'` | `'assets/uploads/notes123.jpeg'` | Point to moved upload asset & fix broken path |
| `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` | 70 | `const downloadPath= "tests/Additional/Download/sample.txt"` | `const downloadPath= "test-results/downloads/sample.txt"` | Redirect runtime download to ignored `test-results/` |
| `tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts` | 73 | ``const downloadPath1=`tests/Additional/Download/${download.suggestedFilename()}` `` | ``const downloadPath1=`test-results/downloads/${download.suggestedFilename()}` `` | Redirect runtime download to ignored `test-results/` |
| `tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts` | 34 | ``await page.screenshot({path:`tests/Additional/Download/screenshots/pageFor_${value}.png`})`` | ``await page.screenshot({path:`test-results/screenshots/pageFor_${value}.png`})`` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts` | 45 | `const jsonDataPath = path.resolve(process.cwd(), 'tests', 'Upload', 'data.json');` | `const jsonDataPath = path.resolve(process.cwd(), 'testdata', 'data.json');` | Point to moved JSON fixture in `testdata/` |
| `tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts` | 58 | ``const screenshotPath = path.resolve(process.cwd(), 'tests', 'Download', 'screenshots',`${email}.png`);`` | ``const screenshotPath = path.resolve(process.cwd(), 'test-results', 'screenshots',`${email}.png`);`` | Redirect runtime screenshot to ignored `test-results/` |
| `tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts` | 66 | `const csvPath= path.resolve(process.cwd(), 'tests', 'Upload', 'login_credentials.csv');` | `const csvPath= path.resolve(process.cwd(), 'testdata', 'login_credentials.csv');` | Point to moved CSV fixture in `testdata/` |
| `tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts` | 93 | ``const screenshotPath = path.resolve(process.cwd(), 'tests', 'Download', 'screenshots',`${value.email}.png`);`` | ``const screenshotPath = path.resolve(process.cwd(), 'test-results', 'screenshots',`${value.email}.png`);`` | Redirect runtime screenshot to ignored `test-results/` |

*(Note: 24 line edits listed above across the 4 files—lines 42–45 in `1PWfileUploadDownload.spec.ts` share a single multi-line `// [CHANGED]:` header immediately above line 42.)*

### Documentation & Flag Comments Added
- Added standardized `/* ... */` header blocks (`Order / Track`, `Topic`, `Purpose`, `Key Concepts`, `QE Relevance`, `Key Takeaway / Gotcha`, `Run Command`) to all 25 active `.spec.ts` files (`PW-01`–`PW-25`) and `_archive/1PwWebtables.dynamic.spec.ts` (`ARCHIVE-01`).
- Added concise inline `//` comments and `// [CHECK MANUALLY]:` tags without altering any test logic, assertions, `test.only()` calls, or pre-existing comments.

---

## (c) Non-Negotiable Integrity Confirmation

- **0 files deleted** (55 original files remain + 2 new documentation files `REVISION_INDEX.md` and `CHANGES_LOG.md` = 57 total tracked/working files).
- **0 original filenames renamed** (every moved file retained its exact basename).
- **0 functions, variables, classes, or test titles renamed**, and **0 executable test logic refactored**.
- **0 `test.only` calls or syntax/logic bugs modified** (all left intact and tagged `// [CHECK MANUALLY]:`).
- **`package.json`, `playwright.config.ts`, `.github/workflows/playwright.yml`, and `.gitignore` untouched.**
- **Zero `npm install`, `npx playwright install`, `git commit`, or `git push` commands executed.**
