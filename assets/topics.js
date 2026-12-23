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
  "phys": {"name": "Physics a driver needs", "short": "Physics", "dir": "01-physics-for-drivers", "color": "s1"},
  "engine": {"name": "How an engine makes power", "short": "Engine basics", "dir": "02-engine-basics", "color": "s2"},
  "airfuel": {"name": "Air, fuel, spark & exhaust", "short": "Air, fuel & spark", "dir": "03-air-fuel-spark-exhaust", "color": "s3"},
  "ems": {"name": "Oil, cooling & engine management", "short": "Oil, cooling & ECU", "dir": "04-oil-cooling-engine-management", "color": "s4"},
  "drive": {"name": "Drivetrain: clutches, gearboxes & differentials", "short": "Drivetrain", "dir": "05-drivetrain", "color": "s5"},
  "tyre": {"name": "Wheels & tyres", "short": "Wheels & tyres", "dir": "06-wheels-tyres", "color": "s6"},
  "chassis": {"name": "Suspension & steering", "short": "Chassis", "dir": "07-suspension-steering", "color": "s7"},
  "brake": {"name": "Brakes", "short": "Brakes", "dir": "08-brakes", "color": "s8"},
  "elec": {"name": "Electrical systems", "short": "Electrical", "dir": "09-electrical-systems", "color": "s1"},
  "safety": {"name": "Safety systems", "short": "Safety", "dir": "10-safety-systems", "color": "s2"},
  "adas": {"name": "Driver assistance", "short": "Driver assistance", "dir": "11-driver-assistance", "color": "s3"},
  "ev": {"name": "Hybrid & electric vehicles", "short": "Hybrid & electric", "dir": "12-hybrid-electric", "color": "s4"},
  "aero": {"name": "Aerodynamics & fuel economy", "short": "Aero & economy", "dir": "13-aero-fuel-economy", "color": "s5"},
  "diag": {"name": "Maintenance & diagnostics", "short": "Diagnostics", "dir": "14-maintenance-diagnostics", "color": "s6"}
}/*CATS*/;

// Registry of every topic page, appended by tools/newpage.py. Array order = the learning path (prev/next links).
// Area `dir` = its folder: topics/<dir>/<slug>/ holds the page (index.html) and, on sites with Python, its script.
// `year` (or null) places the page on the timeline; `who` and `paper` are the historical anchors (may be empty).
window.TOPICS = [
  { slug: "friction-grip", cat: "phys", year: 1699, title: "Friction & grip",
    who: "Guillaume Amontons (1699), Charles-Augustin de Coulomb (1785)", paper: "De la résistance causée dans les machines (1699)",
    blurb: "Friction holds up to μ times the force pressing two surfaces together, and grip that has not yet slipped is stronger than sliding friction." },
  { slug: "torque-levers", cat: "phys", year: null, title: "Torque & levers",
    who: "Archimedes (c. 250 BCE)", paper: "On the Equilibrium of Planes (c. 250 BCE)",
    blurb: "Torque is force times lever arm, and at a wheel the axle torque divided by the tyre radius is the push on the road." },
  { slug: "stopping-distance", cat: "phys", year: null, title: "Stopping distance",
    who: "", paper: "",
    blurb: "Stopping distance is the distance covered while you react plus the braking distance, and the braking part grows with the square of the speed." },
  { slug: "four-stroke-cycle", cat: "engine", year: 1876, title: "The four-stroke cycle",
    who: "Nicolaus August Otto (1876)", paper: "German patent DRP 532 (1877)",
    blurb: "Intake, compression, power and exhaust take two crankshaft turns, and only one stroke in four pushes on the crank." },
  { slug: "torque-power-curves", cat: "engine", year: null, title: "Torque & power curves",
    who: "James Watt (the horsepower, 1780s); Gaspard de Prony (brake dynamometer, 1821)", paper: "",
    blurb: "An engine's torque changes with rpm, and power is torque times rpm, so peak power arrives above peak torque." },
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
