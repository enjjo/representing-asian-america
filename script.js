// ===== Settings: the only lines you normally need to change =====

// Approved entries saved in this repo. Add one file per semester.
const ENTRY_FILES = [
  "data/sample-entries.csv",
];

// The published CSV link of your live claimed-works list (see README).
// Set it to "" to list only the works in ENTRY_FILES.
const CLAIMED_LIST_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRXf0b9dL_6H1vhf3AMMRMX2i4I37VFSEQq-40a2FraE7OOzpg5Tfju3BxjQRPojYY4c-8eaL_FFeGI/pub?gid=0&single=true&output=csv";


// ===== Map =====

// Create the map in the <div id="map"> with a starting world view
const map = L.map("map").setView([30, -40], 2);

// The background map: a light, muted style so the pins stand out
const CARTO_KEY = "cb1_5h9a_1_e5990562e872a3e16dfb9f70";
L.tileLayer(`https://basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key=${CARTO_KEY}`, {  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  maxZoom: 19,
}).addTo(map);

// A layer that groups nearby pins into numbered circles.
// Clicking a circle zooms in; pins at the exact same spot fan out.
const pins = L.markerClusterGroup({
  iconCreateFunction: (group) => L.divIcon({
    html: group.getChildCount(),
    className: "cluster",
    iconSize: [34, 34],
  }),
});
map.addLayer(pins);

// What a single pin looks like (styled in style.css under .pin)
const pinIcon = L.divIcon({ className: "pin", iconSize: [14, 14] });


// ===== Page elements we fill in =====
const panel = document.getElementById("panel");
const list = document.getElementById("list");
const genreFilter = document.getElementById("genre-filter");

let entries = [];  // approved entries, from ENTRY_FILES
let claimed = [];  // every claimed title, from CLAIMED_LIST_URL


// ===== Loading data =====

// Read one CSV file (or link) and return its rows as objects,
// using the header row as names: row.title, row.author, ...
function loadCSV(url) {
  return new Promise((resolve) => {
    Papa.parse(url, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => resolve(results.data),
      error: () => resolve([]),  // a missing file or dead link won't break the page
    });
  });
}

async function start() {
  // Load every semester file and combine them into one list
  const files = await Promise.all(ENTRY_FILES.map(loadCSV));
  entries = files.flat();

  // Give each entry a pin, skipping rows with unreadable coordinates
  entries = entries.filter((entry) => {
    const [lat, lng] = (entry.coordinates || "").split(",").map(Number);
    if (isNaN(lat) || isNaN(lng)) return false;
    entry.marker = L.marker([lat, lng], { icon: pinIcon, title: entry.title });
    entry.marker.on("click", () => showEntry(entry));
    return true;
  });

  if (CLAIMED_LIST_URL) claimed = await loadCSV(CLAIMED_LIST_URL);

  buildGenreFilter();
  update();

  // Zoom the map to fit all the pins
  if (entries.length > 0) map.fitBounds(pins.getBounds(), { padding: [40, 40] });
}


// ===== Genre filter =====

// Fill the dropdown with every genre that appears in the entries
function buildGenreFilter() {
  const genres = [...new Set(entries.map((entry) => entry.genre))].sort();
  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreFilter.appendChild(option);
  });
  genreFilter.addEventListener("change", update);
}

// Redraw the pins and the list for the chosen genre
function update() {
  const genre = genreFilter.value;  // "" means all genres
  const shown = entries.filter((entry) => genre === "" || entry.genre === genre);

  pins.clearLayers();
  shown.forEach((entry) => pins.addLayer(entry.marker));

  buildList(shown, genre);
}


// ===== List of works =====

// Lowercase, trimmed title, used to match the claimed list to the entries
const key = (title) => (title || "").trim().toLowerCase();

function buildList(shown, genre) {
  // Approved entries: clickable
  const items = shown.map((entry) => ({ entry, title: entry.title, author: entry.author }));

  // Claimed titles not yet on the map: shown only under "All genres"
  if (genre === "") {
    const onMap = new Set(entries.map((entry) => key(entry.title)));
    claimed
      .filter((row) => row.title && !onMap.has(key(row.title)))
      .forEach((row) => items.push({ entry: null, title: row.title, author: row.author }));
  }

  items.sort((a, b) => a.title.localeCompare(b.title));

  list.replaceChildren();
  items.forEach((item) => {
    const li = document.createElement("li");
    if (item.entry) {
      const button = document.createElement("button");
      button.textContent = `${item.title} `;
      addText(button, "span", `— ${item.author}`, "author");
      button.addEventListener("click", () => jumpTo(item.entry));
      li.appendChild(button);
    } else {
      li.className = "pending";
      li.textContent = `${item.title} — ${item.author} `;
      addText(li, "em", "awaiting review");
    }
    list.appendChild(li);
  });
}

// Zoom to an entry's pin (opening its circle if needed), then show it
function jumpTo(entry) {
  document.getElementById("map").scrollIntoView({ behavior: "smooth" });
  pins.zoomToShowLayer(entry.marker, () => showEntry(entry));
}


// ===== Reading panel =====

// Add an element with plain text (never HTML, so student text is shown as typed)
function addText(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.appendChild(element);
}

function showEntry(entry) {
  panel.replaceChildren();
  addText(panel, "h2", entry.title);
  addText(panel, "p", `${entry.author}, ${entry.year} · ${entry.genre}`, "meta");
  addText(panel, "p", entry.location, "place");
  addText(panel, "h3", "Context");
  addText(panel, "p", entry.context);
  addText(panel, "h3", "Close reading");
  addText(panel, "p", entry.close_reading);
  if (entry.citation) addText(panel, "p", `Quoted from: ${entry.citation}`, "citation");
  addText(panel, "p", `Contributed by ${entry.contributor}`, "contributor");
  panel.scrollTop = 0;
}


start();
