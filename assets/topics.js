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
  { slug: "fuel-injection", cat: "airfuel", year: 1967, title: "Fuel injection: port and direct",
    who: "Bosch D-Jetronic (1967); Mitsubishi GDI (1996)", paper: "",
    blurb: "The engine computer meters petrol by how long each injector stays open; port injectors spray at a few bar into the intake, direct injectors at a few hundred bar into the cylinder." },
  { slug: "ignition-system", cat: "airfuel", year: 1902, title: "Ignition: coil, spark plug and timing",
    who: "Gottlob Honold and Robert Bosch (1902); Charles Kettering (1910s)", paper: "Bosch high-voltage magneto ignition with spark plug (patent application 1902)",
    blurb: "The ignition coil stores energy in a magnetic field and releases it as 20–40 kV, enough to jump the spark-plug gap, and the engine computer fires earlier as the revs rise." },
  { slug: "turbocharger", cat: "airfuel", year: 1905, title: "Turbochargers",
    who: "Alfred Büchi (patent 1905)", paper: "",
    blurb: "Exhaust gas spins a turbine that drives a compressor, pushing denser air into the engine; it needs exhaust flow to spool up (lag), and a wastegate caps the boost." },
  { slug: "lubrication-oil", cat: "ems", year: 1886, title: "Lubrication and engine oil",
    who: "Beauchamp Tower (1883); Osborne Reynolds (1886); Richard Stribeck (1902)", paper: "O. Reynolds, \"On the theory of lubrication and its application to Mr. Beauchamp Tower's experiments\" (1886)",
    blurb: "In plain bearings the shaft floats on a wedge of oil pumped in under pressure; viscosity, speed and load decide whether the film holds or metal touches metal." },
  { slug: "cooling-system", cat: "ems", year: 1934, title: "Cooling system and thermostat",
    who: "Sergius Vernet (1934)", paper: "",
    blurb: "Coolant carries heat from the engine to the radiator; the thermostat holds the engine at its working temperature and the fan helps when the car is slow." },
  { slug: "gear-ratios-road-speed", cat: "drive", year: 1891, title: "Gearing a car: ratios & road speed",
    who: "Émile Levassor (1891)", paper: "Panhard et Levassor sliding-gear gearbox (1891)",
    blurb: "Each gear times the final drive sets how engine rpm becomes road speed, and how engine torque becomes push at the wheels." },
  { slug: "clutch", cat: "drive", year: null, title: "The clutch",
    who: "", paper: "",
    blurb: "A spring-loaded friction disc locks the engine to the gearbox; letting it slip is how a car pulls away from standstill." },
  { slug: "differential", cat: "drive", year: 1827, title: "The differential",
    who: "Onésiphore Pecqueur (1827)", paper: "",
    blurb: "An open differential lets the outer wheel turn faster in a bend while splitting the torque equally, so if one wheel is on ice the other gets almost nothing." },
  { slug: "tyre-slip-curve", cat: "tyre", year: 1987, title: "Slip ratio & the slip curve",
    who: "Egbert Bakker, Lars Nyborg and Hans B. Pacejka (1987)", paper: "Tyre modelling for use in vehicle dynamics studies, SAE paper 870421 (1987)",
    blurb: "A braking or driving tyre turns slightly slower or faster than the road passes; grip peaks at about 10–15 per cent slip and falls when the wheel locks or spins." },
  { slug: "slip-angle", cat: "tyre", year: null, title: "Slip angle & cornering force",
    who: "", paper: "",
    blurb: "A cornering tyre points slightly away from where it travels; that slip angle twists the contact patch and makes the sideways force, until the patch slides." },
  { slug: "quarter-car-suspension", cat: "chassis", year: null, title: "Springs & dampers: the quarter-car",
    who: "Maurice Olley (General Motors, 1930s)", paper: "",
    blurb: "The spring carries the body and soaks up bumps, the damper stops the bouncing: one corner of a car, a heavy body and a light wheel, rides over a bump." },
  { slug: "rack-and-pinion", cat: "chassis", year: null, title: "Rack-and-pinion steering",
    who: "BMW 303 (1933); Ackermann geometry (Lankensperger and Ackermann, 1816–1818)", paper: "",
    blurb: "The steering wheel turns a small pinion that slides a toothed rack sideways; tie rods swing the front wheels, and the steering ratio sets how many turns it takes from lock to lock." },
  { slug: "understeer-oversteer", cat: "chassis", year: 1940, title: "Understeer & oversteer",
    who: "Maurice Olley (1930s); P. Riekert and T. E. Schunck (1940); L. Segel (1956)", paper: "Riekert and Schunck, \"Zur Fahrmechanik des gummibereiften Kraftfahrzeugs\" (1940)",
    blurb: "When the front tyres need more slip angle than the rears the car runs wide (understeer); when the rears need more, the tail swings out (oversteer)." },
  { slug: "brake-hydraulics", cat: "brake", year: 1921, title: "Brake hydraulics: pedal, booster & master cylinder",
    who: "Fred Duesenberg (Duesenberg Model A, 1921); Malcolm Loughead (Lockheed)", paper: "",
    blurb: "The pedal lever and booster multiply your foot force, the master cylinder turns it into fluid pressure and the caliper pistons into a clamping force, with two circuits as a backup." },
  { slug: "abs", cat: "brake", year: 1978, title: "ABS: anti-lock brakes",
    who: "Bosch and Mercedes-Benz (S-Class, 1978); Dunlop Maxaret (aircraft, 1950s; Jensen FF, 1966)", paper: "",
    blurb: "Wheel-speed sensors spot a wheel about to lock and valves pulse its brake pressure several times a second, keeping the tyre near its peak grip and the car steerable." },
  { slug: "battery-12v", cat: "elec", year: 1859, title: "The 12-volt battery",
    who: "Gaston Planté (1859), Camille Faure (1881)", paper: "G. Planté, \"Recherches sur l'électricité\" (1879)",
    blurb: "Lead plates in sulfuric acid store the energy that cranks the engine; the resting voltage tells how full the battery is, and cold takes power away just when the starter needs most." },
  { slug: "alternator-charging", cat: "elec", year: 1960, title: "Alternator & charging",
    who: "Chrysler (Valiant, 1960)", paper: "",
    blurb: "A spinning electromagnet induces three-phase AC in the stator, six diodes turn it into DC and a regulator holds about 14 V to run the car and recharge the battery." },
  { slug: "crumple-zones", cat: "safety", year: 1959, title: "Crumple zones & the safety cell",
    who: "Béla Barényi (patent 1951/1952); Mercedes-Benz W111 (1959)", paper: "DE patent 854 157, \"Kraftfahrzeug, insbesondere zur Beförderung von Personen\" (1952)",
    blurb: "The front and rear of a car are built to fold up progressively and soak up the crash energy, while a stiff cage around the occupants keeps its shape." },
  { slug: "seat-belts", cat: "safety", year: 1959, title: "Seat belts, pretensioners & load limiters",
    who: "Nils Bohlin, Volvo (1959); Mercedes-Benz (pretensioner 1981, load limiter 1995)", paper: "N. I. Bohlin, US patent 3,043,625, \"Three-point seat belt system\" (1962)",
    blurb: "The belt ties you to the slowing car early; a pretensioner reels in the slack within milliseconds, and a load limiter lets the belt give a little to cap the force on your chest." },
  { slug: "airbags", cat: "safety", year: 1981, title: "Airbags",
    who: "John Hetrick and Walter Linderer (patents 1951–1953); Allen Breed (crash sensor, 1968); Mercedes-Benz S-Class (1981)", paper: "",
    blurb: "Crash sensors decide within about 10–20 ms whether to fire, a gas generator fills the bag in about 30 ms, and the bag then vents to cushion you." },
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
