# Representing Asian America

A class map of Asian American literature and film. Students submit entries through a Google Form; approved entries are saved here as CSV files, and the website shows them as pins on a map.

## What each file does

| File | What it does |
| --- | --- |
| `index.html` | The page's structure: title, intro, map, reading panel, list of works, footer |
| `style.css` | The look: colors, fonts, spacing. Colors and fonts are set at the top. |
| `script.js` | Reads the data, places the pins, builds the list and the genre filter. Settings are at the top. |
| `data/` | Approved entries, one CSV file per semester |
| `data/sample-entries.csv`, `data/sample-claimed.csv` | Sample data for trying the site. Delete once you have real entries. |

The site uses three free libraries, loaded in `index.html`: **Leaflet** (the map), **Leaflet.markercluster** (numbered circles) and **PapaParse** (reads CSV files).

---

## 1. Put the site on GitHub (once)

1. On github.com, click **New repository**. Name it `representing-asian-america`, set it to **Public**, and create it.
2. Click **uploading an existing file**, drag in everything from this folder (including the `data` folder), and click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
4. After a minute or two the site is live at `https://YOUR-GITHUB-ID.github.io/representing-asian-america/`.

---

## 2. The Google Form (institutional account)

Create the questions in this order. The sheet formulas below assume this order.

| # | Question | Type | Settings |
| --- | --- | --- | --- |
| 1 | First name | Short answer | Required |
| 2 | Last name | Short answer | Required. Only the initial is shown. |
| 3 | List my entry anonymously | Checkboxes, one option: "Yes, list my entry as Anonymous" | Optional |
| 4 | Title | Short answer | Required |
| 5 | Author / director | Short answer | Required |
| 6 | Year | Short answer | Required. Response validation → Number → Whole number |
| 7 | Genre | Dropdown: novel, short story, poetry, memoir, graphic novel / memoir, drama, experimental / hybrid, film, other | Required |
| 8 | Chief location | Short answer | Required. Help text below. |
| 9 | Coordinates | Short answer | Required. Help text and validation below. |
| 10 | Context | Paragraph | Required |
| 11 | Close reading | Paragraph | Required |
| 12 | Page number or timestamp of your quote | Short answer | Required |
| 13 | Confirmation | Checkboxes, one option: "I checked the class map and my work isn't already listed" | Required |

**Do not turn on "Collect email addresses"** unless you're ready to shift every column letter below by one. (If you do turn it on, the email lands in column B.)

**Help text for Chief location**

> Choose the one place most central to the work, where most of it unfolds or the place it is most closely tied to. If the work moves between several places (for example, *Citizen 13660* moves from Berkeley to the Tanforan Assembly Center to the Topaz camp in Utah), pick the one you consider most important.

**Help text for Coordinates**

> Open Google Maps, right-click the exact spot, and click the numbers at the top of the menu to copy them. Paste them here, e.g. 39.4176, -112.7728

**Validation for Coordinates:** Response validation → Regular expression → Matches →

```
^-?\d{1,2}(\.\d+)?,\s*-?\d{1,3}(\.\d+)?$
```

Error text: "Please paste coordinates in the form 39.4176, -112.7728"

**Help text for Close reading**

> Choose a scene or passage that stands out to you. Include at least one direct quote (dialogue counts for film), and share your analysis and interpretation in relation to the context above. One short paragraph.

**Instructions for students**

> Choose a work of literature or film by or about Asian Americans. Any genre counts, including graphic memoir and experimental writing, and works we read in class are welcome. Before you begin, check the class map [LINK TO SITE] to make sure no one has already chosen your work. Each entry must be new. Then fill out the form. Each accepted entry earns 0.5 points, up to 5 points (10 entries).

---

## 3. The response sheet (private, institutional account)

In the form, click **Responses → Link to Sheets**. The sheet's first tab is called **Form Responses 1**, with columns A (Timestamp) through N (Confirmation). Add four columns of your own:

| Column | Header | What to put in it |
| --- | --- | --- |
| O | Display name | Paste the formula below into **O1**. It fills every row automatically. |
| P | Duplicate? | Paste the formula below into **P1**. |
| Q | Approved | Select Q2:Q1000, then **Insert → Checkbox** |
| R | Score | Type 0, 0.25 or 0.5 |

**O1: display name** ("First L." or "Anonymous")

```
={"Display name"; ARRAYFORMULA(IF(E2:E="", "", IF(D2:D<>"", "Anonymous", B2:B & " " & LEFT(C2:C, 1) & ".")))}
```

**P1: flags a title submitted more than once**

```
={"Duplicate?"; ARRAYFORMULA(IF(E2:E="", "", IF(COUNTIF(E2:E, E2:E)>1, "DUPLICATE", "")))}
```

The earliest timestamp keeps the work; mark the later one 0 and ask the student to choose another.

**Export tab.** Add a new tab called **Map export** and paste this into **A1**. It shows only approved rows and only the public columns, with the exact headers the website expects:

```
=QUERY('Form Responses 1'!A:R, "select E, F, G, H, I, J, K, L, M, O where Q = TRUE label E 'title', F 'author', G 'year', H 'genre', I 'location', J 'coordinates', K 'context', L 'close_reading', M 'citation', O 'contributor'", 1)
```

---

## 4. The live claimed-works list (optional)

This lets students see every claimed title, including ones you haven't reviewed yet. It holds only titles and authors.

1. Create a **new, separate** spreadsheet (e.g. "Claimed works – public"). Keeping it separate means nothing private can be reached through the published link.
2. In **A1**, paste this, replacing the link with your response sheet's address:

   ```
   =QUERY(IMPORTRANGE("PASTE-RESPONSE-SHEET-LINK-HERE", "Form Responses 1!E:F"), "select Col1, Col2 where Col1 is not null label Col1 'title', Col2 'author'", 1)
   ```

   Click **Allow access** when asked.
3. **File → Share → Publish to web.** Choose this sheet, choose **Comma-separated values (.csv)**, click **Publish**, and copy the link.
4. In `script.js` on GitHub (click the file, then the pencil icon), paste the link as `CLAIMED_LIST_URL`, then **Commit changes**.

Google refreshes published data about every five minutes. If the link ever stops working (for example, after you change universities), the site still works and lists the works in your saved files.

---

## 5. Each time you approve a batch

1. In the response sheet, check **Duplicate?**, enter a **Score**, and tick **Approved**.
2. Open the **Map export** tab, then **File → Download → Comma-separated values (.csv)**.
3. Rename the file for the semester, e.g. `2026-fall.csv`.
4. On GitHub, open the `data` folder → **Add file → Upload files** → drag the file in → **Commit changes**. Uploading a file with the same name replaces the old one; GitHub keeps every earlier version in its history.
5. The first time you upload a semester's file, add its name to `ENTRY_FILES` at the top of `script.js`:

   ```js
   const ENTRY_FILES = [
     "data/2026-fall.csv",
     "data/2027-spring.csv",
   ];
   ```

   Remove `"data/sample-entries.csv"` once you have real entries, and delete the two sample files.

The site updates a minute or two after each upload.

**When you change universities:** make sure the latest semester file is uploaded. Everything the site needs is then in this repo. At the new job, recreate the form and sheet (sections 2–4) and keep adding semester files here.

---

## Changing things later

| To change | Edit |
| --- | --- |
| Site title, intro sentence, footer | `index.html` |
| Accent color, fonts | The top of `style.css` (`--accent`, `--serif`, `--sans`) |
| Which data files are shown, the claimed-list link | The top of `script.js` |
| What the reading panel shows | `showEntry` in `script.js` |

## Previewing on your own computer

Double-clicking `index.html` shows a blank map, because browsers won't let a page read files from your disk. To preview locally, open a terminal in this folder and run `python3 -m http.server`, then visit `http://localhost:8000`. Or upload your changes to GitHub and view the live site.

To keep a synced copy on your computer, install **GitHub Desktop** and clone this repository.
