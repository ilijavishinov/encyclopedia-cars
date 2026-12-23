// Site settings: written by tools/new_site.py (JSON between the SITE markers; the tools read it too).
//   title, brand (topbar HTML), tagline, key (prefix of the browser's saved settings), timeline (true, false, or
//   { segs: [[from, to, share], ...], ticks: [...], eras: [[from, to, "name"], ...] }), python, safetyFirst
window.SITE = /*SITE*/{
  "title": "Interactive Car Atlas",
  "brand": "Interactive <span>Car</span> Atlas",
  "tagline": "How a car works, part by part, one idea per page, each with a live lab.",
  "key": "cars",
  "timeline": true,
  "python": false,
  "safetyFirst": false,
  "skill": "cars-page",
  "subject": "How car parts work, from the four-stroke engine and gearbox to brakes, suspension, electrics and electric drives",
  "github": "ilijavishinov"
}/*SITE*/;

// Areas in learning order: written by tools/import_curriculum.py from research/curriculum.md (JSON between the CATS markers).
//   key: { name, short (timeline lanes and buttons), dir (folder under topics/), color (theme series slot "s1".."s8") }
window.CATS = /*CATS*/{
}/*CATS*/;

// Registry of every topic page, appended by tools/newpage.py. Array order = the learning path (prev/next links).
// Area `dir` = its folder: topics/<dir>/<slug>/ holds the page (index.html) and, on sites with Python, its script.
// `year` (or null) places the page on the timeline; `who` and `paper` are the historical anchors (may be empty).
window.TOPICS = [
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
