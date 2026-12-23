# Playwright + TypeScript Revision Index

> **Branch:** `streamline-revision` | **Test Runner Config:** `playwright.config.ts` (`testDir: './tests'`, default `testMatch`, `chromium` project)
> **Note:** `node_modules/` is currently absent locally. Run `npm ci` and `npx playwright install --with-deps` before executing Playwright commands.

---

## 1. Quick Commands

```bash
# Run a single revision spec file (headed or headless)
npx playwright test tests/01-locators/pwlocators.spec.ts
npx playwright test tests/02-assertions-and-waits/058_lab_assertions.spec.ts --headed

# Run an entire numbered topic folder
npx playwright test tests/03-forms-and-dropdowns

# Filter by tag (from PW-24)
npx playwright test tests/10-groups-tags-and-annotations/1PWGroups_Tags_Annotation.spec.ts --grep "@smoke"
npx playwright test tests/10-groups-tags-and-annotations/1PWGroups_Tags_Annotation.spec.ts --grep "(?=.*@vi)(?=.*@anvi)"

# Open the last generated HTML report
npx playwright show-report
```

---

## 2. Inline TypeScript Concepts Map

Zero standalone TypeScript fundamental files exist in this repository (every `.ts` file under `tests/` is a `.spec.ts` Playwright test). The map below points to the exact files and line numbers where TypeScript constructs appear inline:

| TypeScript Concept | Exact File & Line(s) | What Appears There |
|---|---|---|
| **Primitives & DOM/PW Type Annotations** | [pwlocators.spec.ts](tests/01-locators/pwlocators.spec.ts#L38), [1PwInputActions.spec.ts](tests/03-forms-and-dropdowns/1PwInputActions.spec.ts#L40), [1PwDropdownsStatic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts#L37), [1PwWebtables.Pagination.spec.ts](tests/04-collections-and-webtables/1PwWebtables.Pagination.spec.ts#L16), [1PWFrames.spec.ts](tests/07-dialogs-frames-and-shadow-dom/1PWFrames.spec.ts#L21), [1PWMouse_Keyboard.spec.ts](tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts#L184), [Scroll.spec.ts](tests/06-mouse-keyboard-and-scroll/Scroll.spec.ts#L112) | `Locator`, `string`, `string[]`, `boolean`, `Frame[]`, `Dialog`, `HTMLSelectElement` |
| **Typed Array of Locators (`Locator[]`)** | [1PwArrayMethods.spec.ts](tests/04-collections-and-webtables/1PwArrayMethods.spec.ts#L61) | `let productLocators:Locator[]=await products.all()` |
| **Nullish Coalescing (`??`)** | [1PwInputActions.spec.ts](tests/03-forms-and-dropdowns/1PwInputActions.spec.ts#L40), [Demo.spec.ts](tests/01-locators/Demo.spec.ts#L86-L88) | Fallback to `''` when `getAttribute(...)` / `textContent()` returns `null` |
| **Typed Function + Default Parameter** | [1PwDatePicker.spec.ts](tests/05-datepickers/1PwDatePicker.spec.ts#L12) | `const SelectDates = async (page:Page, year:string, month:string, date:string, future:boolean=true) => ...` |
| **Interfaces** | [DataDriven_Parallel.spec.ts](tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts#L69-L72) | `interface Data { email: string; password: string }` for typed CSV rows |
| **Generic Collections (`Set<T>`, `Map<K, V>`)** | [1PwDropdownsStatic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts#L155), [1PwDropdownsStatic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts#L197), [1PwDropdownsStatic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts#L231), [1pwRadio.spec.ts](tests/03-forms-and-dropdowns/1pwRadio.spec.ts#L76) | `new Set<string>()`, `new Map<string, boolean>()`, `new Map<string, number>()`, `new Map<number, string>()` |
| **`async` / `await` & `Promise.all`** | [1PwWebtables.spec.ts](tests/04-collections-and-webtables/1PwWebtables.spec.ts#L46-L49), [1PWmultipleTabs.spec.ts](tests/08-tabs-auth-and-emulation/1PWmultipleTabs.spec.ts#L52), [1PWfileUploadDownload.spec.ts](tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts#L61) | Concurrent `waitForEvent('page' \| 'download')` + trigger click, and `Promise.all(rows.map(...))` |
| **Enums / Classes / Abstract / Generics / Local Modules** | `NONE FOUND` | No standalone TypeScript files exist (`2PWclass.spec.ts` contains no classes) |

---

## 3. Morning Revision Checklist (`PW-01` to `PW-25`)

- [ ] **PW-01** — [pwlocators.spec.ts](tests/01-locators/pwlocators.spec.ts) | `Core for QE` — Demonstrates all 7 Playwright `getBy*` locators (`getByAltText`, `getByText`, `getByRole`, `getByLabel`, `getByPlaceholder`, `getByTitle`, `getByTestId`). *(Has `[CHECK MANUALLY]` on local URL)*
- [ ] **PW-02** — [csslocators.spec.ts](tests/01-locators/csslocators.spec.ts) | `Core for QE` — Practices CSS ID, class, attribute, and combined selectors on Demo Web Shop search.
- [ ] **PW-03** — [Demo.spec.ts](tests/01-locators/Demo.spec.ts) | `Good to know` — Early sandbox exploring `getBy*`, CSS combinators, XPath predicates, `.all()`, and `.count()`. *(Has `[CHECK MANUALLY]`)*
- [ ] **PW-04** — [058_lab_assertions.spec.ts](tests/02-assertions-and-waits/058_lab_assertions.spec.ts) | `Core for QE` — Reference lab covering page, visibility, state, text, attribute, CSS, count, and role assertions.
- [ ] **PW-05** — [059_soft_vs_hard_Assertion.spec.ts](tests/02-assertions-and-waits/059_soft_vs_hard_Assertion.spec.ts) | `Core for QE` — Compares fail-fast `expect()` against continuing `expect.soft()`. *(Has intentional failure `[CHECK MANUALLY]`)*
- [ ] **PW-06** — [060_demo_auto_waiting.spec.ts](tests/02-assertions-and-waits/060_demo_auto_waiting.spec.ts) | `Core for QE` — Shows auto-waiting, `test.slow()`, per-assertion timeouts, and `{force: true}` clicks.
- [ ] **PW-07** — [1PwInputActions.spec.ts](tests/03-forms-and-dropdowns/1PwInputActions.spec.ts) | `Core for QE` — Tests text input checks, `getAttribute` with `??`, `fill()`, and `inputValue()`. *(Has `[CHECK MANUALLY]`)*
- [ ] **PW-08** — [1pwRadio.spec.ts](tests/03-forms-and-dropdowns/1pwRadio.spec.ts) | `Core for QE` — Covers radio buttons, bulk checkbox check/uncheck loops, `.map()`, `.slice()`, and toggling. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-09** — [1PwDropdownsStatic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts) | `Core for QE` — Covers `<select>` single/multi-select, `slice().sort()`, duplicate checks with `Set`, and `Map` lookups. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-10** — [1PwDropdownsDynamic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsDynamic.spec.ts) | `Core for QE` — Handles Amazon search suggestions and custom `div[role="listbox"]` dropdowns in OrangeHRM. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-11** — [1PwArrayMethods.spec.ts](tests/04-collections-and-webtables/1PwArrayMethods.spec.ts) | `Core for QE` — Iterates locator collections via `.allTextContents()`, `.all()`, `.map()`, `for..of`, and `for..in`. *(Has `[CHECK MANUALLY]`)*
- [ ] **PW-12** — [1PwWebtables.spec.ts](tests/04-collections-and-webtables/1PwWebtables.spec.ts) | `Core for QE` — Parses static HTML `BookTable` rows/headers, filters by author, and sums book prices. *(Has `[CHECK MANUALLY]`)*
- [ ] **PW-13** — [1PwWebtables.Pagination.spec.ts](tests/04-collections-and-webtables/1PwWebtables.Pagination.spec.ts) | `Core for QE` — Traverses DataTables pagination via Next button `isEnabled()`, filters page size, and searches rows. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-14** — [1PwDatePicker.spec.ts](tests/05-datepickers/1PwDatePicker.spec.ts) | `Core for QE` — Automates prev/next jQuery calendar helper, dropdown calendar, and Booking.com date picker. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-15** — [1PWMouse_Keyboard.spec.ts](tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts) | `Good to know` — Practices right-click context menu, hover, dblclick, drag-and-drop, and slider arrow keys. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-16** — [2PWclass.spec.ts](tests/06-mouse-keyboard-and-scroll/2PWclass.spec.ts) | `Good to know` — Practices infinite scroll height checks, `#comboBox` dropdown, and Ctrl+A/C/V + Tab/Shift+Tab shortcuts. *(Misnamed; has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-17** — [Scroll.spec.ts](tests/06-mouse-keyboard-and-scroll/Scroll.spec.ts) | `Good to know` — Demonstrates `window.scrollBy/To`, `scrollIntoViewIfNeeded`, infinite page scroll, and infinite `<select>` scroll. *(Has `[CHECK MANUALLY]`)*
- [ ] **PW-18** — [1PWDialogueAlertBox.spec.ts](tests/07-dialogs-frames-and-shadow-dom/1PWDialogueAlertBox.spec.ts) | `Core for QE` — Handles prompt/alert/confirm dialogs with `page.on('dialog')` and `dialog.accept('john')`.
- [ ] **PW-19** — [1PWFrames.spec.ts](tests/07-dialogs-frames-and-shadow-dom/1PWFrames.spec.ts) | `Core for QE` — Compares `page.frame()` + `childFrames()` against `frameLocator()` and `contentFrame()`. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-20** — [ShadowDOM.spec.ts](tests/07-dialogs-frames-and-shadow-dom/ShadowDOM.spec.ts) | `Good to know` — Checks Shadow DOM heading visibility and inline SVG chart counts/text. *(Has `[CHECK MANUALLY]`)*
- [ ] **PW-21** — [1PWmultipleTabs.spec.ts](tests/08-tabs-auth-and-emulation/1PWmultipleTabs.spec.ts) | `Core for QE` — Uses `httpCredentials` for Basic Auth and `Promise.all([waitForEvent('page'), click])` for new tabs/windows. *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-22** — [1PWEmulation.spec.ts](tests/08-tabs-auth-and-emulation/1PWEmulation.spec.ts) | `Good to know` — Emulates `Galaxy S24` device profile plus dark mode, locale, timezone, viewport, and geolocation. *(Has `[CHECK MANUALLY]`)*
- [ ] **PW-23** — [1PWfileUploadDownload.spec.ts](tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts) | `Core for QE` — Uploads single/multiple files, saves & verifies downloads with `fs`, and opens PDF tabs. Uses [1776709958335.pdf](assets/uploads/1776709958335.pdf), [Declaration Form _ DCEIPB.pdf](assets/uploads/Declaration%20Form%20_%20DCEIPB.pdf), [ketNotes.jpeg](assets/uploads/ketNotes.jpeg), [notes123.jpeg](assets/uploads/notes123.jpeg). *(Has `test.only` + `[CHECK MANUALLY]`)*
- [ ] **PW-24** — [1PWGroups_Tags_Annotation.spec.ts](tests/10-groups-tags-and-annotations/1PWGroups_Tags_Annotation.spec.ts) | `Core for QE` — Organizes tests with `test.describe()`, `{tag}`, `--grep` notes, and annotation notes.
- [ ] **PW-25** — [DataDriven_Parallel.spec.ts](tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts) | `Core for QE` — Parameterizes tests from arrays, JSON, and CSV (`csv-parse/sync`) under `mode: 'serial'`. Uses [data.json](testdata/data.json) and [login_credentials.csv](testdata/login_credentials.csv). *(Has `[CHECK MANUALLY]`)*

---

## 4. Archived WIP, Historical Screenshots & Study Notes

### Archived Code & Generated Screenshots (`_archive/`)
- **ARCHIVE-01:** [_archive/1PwWebtables.dynamic.spec.ts](_archive/1PwWebtables.dynamic.spec.ts) | `YAGNI (keep for reference)` — Incomplete draft with an empty `while(multiplePages)` infinite loop; moved outside `tests/` so Playwright never executes it.
- **Archived Screenshots (`12` `.png` files in `_archive/screenshots/`):** Historical outputs preserved for reference from `1PWMouse_Keyboard.spec.ts` (`test1.png`, `test2.png`, `test3.png`), `2PWclass.spec.ts` (`input2.png`, `input3.png`), and `DataDriven_Parallel.spec.ts` (`pageFor_Whey.png`, `pageFor_creatine.png`, `pageFor_electrolytes.png`, `pageFor_multivitamins.png`, `vicky2411@gmail.com.png`, `invaliduser@example.com.png`, `validuser@example.com.png`). Future test screenshots/downloads now write to git-ignored `test-results/`.

### Unused Test Data Fixture (`testdata/`)
- [testdata/login_credentials.xlsx](testdata/login_credentials.xlsx) — Contains the same 3 dummy credentials (`Test Credentials` sheet) as `data.json` and `login_credentials.csv`; not yet wired into any `.spec.ts` test (`xlsx` is installed in `package.json`).

### Study Notes (`notes/`)
- [notes/PW_TS_methods.txt](notes/PW_TS_methods.txt) — Notes on `fs`/`path`, `csv-parse`, `xlsx`/`exceljs`, hooks, groups, tags, annotations, parallel workers, scrolling, and frames.
- [notes/PW_notes_Udemy.txt](notes/PW_notes_Udemy.txt) — Notes on ARIA, action/expect timeouts, web-first assertions, regex patterns, and soft assertions.
- [notes/Interview_samples.txt](notes/Interview_samples.txt) — 23 coding and Playwright framework interview questions.
- [notes/API.txt](notes/API.txt) — 2-line placeholder note.

---

## 5. Flagged for Manual Check (`[CHECK MANUALLY]`)

### Why GitHub Actions Failed
1. **`forbidOnly: !!process.env.CI` in [playwright.config.ts](playwright.config.ts#L19):** CI immediately aborts `npx playwright test` when any `test.only()` exists in the test suite. Currently **12 active `test.only()` calls exist across 10 files**.
2. **Runtime & assertion bugs:** Even after clearing `test.only()`, multiple specs fail deterministically due to missing `await`s, intentional failing title `'Demo Web Shop2'`, contradictory `toBeDisabled()` check, missing local server (`127.0.0.1:5500/tests/app.html`), invalid `.nth()` CSS strings, and `{browser}` PDF click on `about:blank` (upload paths in `1PWfileUploadDownload.spec.ts` are now fixed to `assets/uploads/`).

### Complete `[CHECK MANUALLY]` Inventory by File

- **[tests/01-locators/pwlocators.spec.ts](tests/01-locators/pwlocators.spec.ts)**
  - Line 91–92: Local VS Code Live Server URL `http://127.0.0.1:5500/tests/app.html` (`tests/app.html` does not exist; no `webServer` runs in CI).
- **[tests/01-locators/Demo.spec.ts](tests/01-locators/Demo.spec.ts)**
  - Lines 119–121: Invalid XPath syntax (`and`/`or` outside predicates) and unawaited unused expressions.
  - Lines 132–135: Clicking all 6 buttons sequentially on one page may fail if the first click navigates away.
- **[tests/02-assertions-and-waits/059_soft_vs_hard_Assertion.spec.ts](tests/02-assertions-and-waits/059_soft_vs_hard_Assertion.spec.ts)**
  - Lines 17–18 & 35–36: Intentionally asserts wrong title `'Demo Web Shop2'` (guaranteed CI failure).
- **[tests/03-forms-and-dropdowns/1PwInputActions.spec.ts](tests/03-forms-and-dropdowns/1PwInputActions.spec.ts)**
  - Lines 34–35: `toBeDisabled()` contradicts `toBeEnabled()` on the same `#name` input.
- **[tests/03-forms-and-dropdowns/1pwRadio.spec.ts](tests/03-forms-and-dropdowns/1pwRadio.spec.ts)**
  - Lines 13–14: `test.only(...)` left active.
  - Lines 53–54: Missing `await` on `expect(checkdays).toBeChecked()`.
- **[tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts)**
  - Lines 74–75: `expect(activeValueIs).toBe(/red/i)` compares string to RegExp with `.toBe()` instead of `.toMatch()`.
  - Lines 89–90: Missing `await`, and `#colors` matches 1 `<select>` element rather than 7 `<option>` elements.
  - Lines 135–136: `ii.sort()` mutates `ii` in place and returns `ii`, so `ii !== jj` is always `false`.
  - Lines 246–247: Asserts `expect(activeValue).toBe('us')` on `#colors`.
  - Lines 258–259: `test.only (...)` left active.
- **[tests/03-forms-and-dropdowns/1PwDropdownsDynamic.spec.ts](tests/03-forms-and-dropdowns/1PwDropdownsDynamic.spec.ts)**
  - Lines 41–42: `para.trim` missing `()` (maps to function references) and loop logs whole `ii` array.
  - Lines 56–57: `test.only(...)` left active; relies on external `amazon.in` / `opensource-demo.orangehrmlive.com`.
- **[tests/04-collections-and-webtables/1PwArrayMethods.spec.ts](tests/04-collections-and-webtables/1PwArrayMethods.spec.ts)**
  - Lines 24–25: `products.count` missing `()` and `await`.
- **[tests/04-collections-and-webtables/1PwWebtables.spec.ts](tests/04-collections-and-webtables/1PwWebtables.spec.ts)**
  - Lines 32–33: Missing `await` on `expect(tableHeaders).toHaveCount(4)`.
- **[tests/04-collections-and-webtables/1PwWebtables.Pagination.spec.ts](tests/04-collections-and-webtables/1PwWebtables.Pagination.spec.ts)**
  - Lines 57–58: `test.only(...)` left active.
  - Lines 70–72: Duplicate nested `if (data.includes('Gavin Cortez'))`.
- **[tests/05-datepickers/1PwDatePicker.spec.ts](tests/05-datepickers/1PwDatePicker.spec.ts)**
  - Lines 71–73: Missing `await` on `.selectOption('Dec')` and `.selectOption('2027')`.
  - Lines 92–93: `test.only(...)` left active; `booking.com` URL includes expired/bot-challenged `chal_t` param.
  - Lines 114–115 & 146–147: `.nth(0)` / `.nth(1)` placed inside CSS selector string instead of chained `.nth(...)`.
  - Lines 117–119 & 149–151: Reassigning `actualMonthCheckin` / `actualMonthCheckout` before `.split(' ')[1]` leaves year `undefined`.
- **[tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts](tests/06-mouse-keyboard-and-scroll/1PWMouse_Keyboard.spec.ts)**
  - Lines 137–138: `test.only(...)` left active.
  - Lines 173–179: Unawaited `page.keyboard.insertText`, `type`, `up`, `down` calls at end of test.
- **[tests/06-mouse-keyboard-and-scroll/2PWclass.spec.ts](tests/06-mouse-keyboard-and-scroll/2PWclass.spec.ts)**
  - Lines 10–11: Misnamed file (`2PWclass` contains no TypeScript classes).
  - Lines 59–60: `test.only(...)` left active; `beforeEach` opens `testautomationpractice.blogspot.com` while title says `sdetqa url`.
- **[tests/06-mouse-keyboard-and-scroll/Scroll.spec.ts](tests/06-mouse-keyboard-and-scroll/Scroll.spec.ts)**
  - Lines 59–60 & 85–86: Missing `await` on `page.evaluate(...)`.
  - Lines 80–81: Literal `{path:'path'}` writes an untracked `path` file at repo root (kept untouched per Phase 2 instructions).
  - Lines 93–94: `totalBookLocators.count` missing `()` and `await`.
- **[tests/07-dialogs-frames-and-shadow-dom/1PWFrames.spec.ts](tests/07-dialogs-frames-and-shadow-dom/1PWFrames.spec.ts)**
  - Lines 52–53: `expect(radio).toBeChecked` missing `()` and `await`.
  - Lines 66–67: Missing `await` on `expect(frame3.locator(...)).toBeVisible()`.
  - Lines 121–122: `test.only(...)` left active (`innerFrame` unused).
- **[tests/07-dialogs-frames-and-shadow-dom/ShadowDOM.spec.ts](tests/07-dialogs-frames-and-shadow-dom/ShadowDOM.spec.ts)**
  - Lines 43–44: `await svg2ndElement.trim()` lacks `null` guard and awaits a string.
- **[tests/08-tabs-auth-and-emulation/1PWmultipleTabs.spec.ts](tests/08-tabs-auth-and-emulation/1PWmultipleTabs.spec.ts)**
  - Lines 69–70: `test.only(...)` left active.
  - Lines 90–92: Asserts third-party `playwright.dev` homepage `'Disney+ Hotstar'` logos.
- **[tests/08-tabs-auth-and-emulation/1PWEmulation.spec.ts](tests/08-tabs-auth-and-emulation/1PWEmulation.spec.ts)**
  - Lines 24–25: `'geoloaction'` typo (should be `'geolocation'`).
  - Lines 27–28: `'Asia/Kolkatta'` typo (should be `'Asia/Kolkata'`).
  - Lines 38–40: Missing `await` on `newPage.setViewportSize(...)` and `newPage.goto(...)`.
- **[tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts](tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts)**
  - Lines 58–59: `test.only(...)` left active.
  - Lines 90–91: `test.only(...)` left active; uses `{browser}` without calling `page.goto()`, so click runs on `about:blank`.
  - Lines 107–108: `test.only(...)` left active.
- **[tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts](tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts)**
  - Lines 82–83: CSV suite test title says `verify json for this ${value.email}`, and screenshot path overwrites JSON suite's `${email}.png`.
- **[_archive/1PwWebtables.dynamic.spec.ts](_archive/1PwWebtables.dynamic.spec.ts)**
  - Lines 19–20: Empty `while(multiplePages)` infinite loop (archived outside `tests/`).
