# Representing Asian America

This is a project that maps Asian American representations. The project began in Fall 2026 in my teaching at Binghamton University. Students contribute entries as an extra-credit opportunity that lets them practice research, by finding representations of Asian America in literature and film, and hone their close reading skills.

## How it works

Students submit entries through a Google Form. After instructor review, approved entries are saved here as CSV files, and the website shows each one as a pin on the map.

## What each file does

| File | What it does |
| --- | --- |
| `index.html` | The page's structure: title, intro, map, reading panel, list of works, footer |
| `style.css` | The look: colors, fonts, spacing. Colors and fonts are set at the top. |
| `script.js` | Reads the data, places the pins, builds the list and the genre filter. Settings are at the top. |
| `data/` | Approved entries, one CSV file per semester |
| `data/sample-entries.csv`, `data/sample-claimed.csv` | Sample test data. Please ignore. |

The site uses three free libraries, loaded in `index.html`: **Leaflet** (the map), **Leaflet.markercluster** (numbered circles) and **PapaParse** (reads CSV files).
