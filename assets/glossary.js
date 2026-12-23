/* Glossary of technical terms. lib.js loads this file and underlines the first occurrence of each
 * term in every paragraph of a lesson; hovering (or tapping) shows the definition and a link to the page
 * that covers the concept (if any). Add terms with tools/add_glossary.py, change them with tools/edit_glossary.py.
 * G("name|alias|alias", "plain-language definition", "page-slug")
 * Plurals ("…s", "…es", "…ies") are matched automatically. ALL-CAPS acronyms and one-word names with
 * capitals inside (pH, LiDAR) match only in exactly that spelling. */
(function () {
  const out = [];
  const G = (names, def, slug) => out.push({ names: names.split("|"), def, slug: slug || "" });

  G("friction coefficient|coefficient of friction", "A number (no unit) that says how much sideways force two surfaces can pass before slipping, as a fraction of the force pressing them together: about 0.8–1.0 for a tyre on dry asphalt, 0.1 or less on ice.", "friction-grip");
  G("static friction|static grip", "Friction between surfaces that are not sliding over each other: it matches the applied force exactly, up to a limit of the static coefficient times the normal force.", "friction-grip");
  G("kinetic friction|sliding friction", "Friction between surfaces that are sliding over each other: a roughly constant force, smaller than the static limit.", "friction-grip");
  G("normal force", "The force pressing two surfaces together at right angles to the contact; for a block or car on level ground it equals the weight, m g.", "friction-grip");
  G("contact patch", "The palm-sized area of a tyre that touches the road at any moment; every force between car and road passes through the four contact patches.", "friction-grip");
  G("torque|moment of force", "The turning effect of a force: the force times its lever arm, measured in newton metres (N·m; 1 N·m = 0.738 lb·ft).", "torque-levers");
  G("lever arm|moment arm", "The perpendicular distance from the pivot to the line along which a force acts; torque is force times lever arm.", "torque-levers");
  G("wheel brace|lug wrench", "The L- or cross-shaped spanner supplied with a car for loosening and tightening its wheel nuts.", "torque-levers");
  G("torque wrench", "A wrench that shows or limits the torque applied, used to tighten wheel nuts and engine bolts to the value in the manual.", "torque-levers");
  G("final drive|final drive ratio", "The last fixed gear reduction in a car's drivetrain, usually inside the differential, multiplying torque (and dividing speed) by about 3 to 4.5 on the way to the wheels.", "torque-levers");
  G("gear ratio", "How many turns the input of a gear pair makes for one turn of its output; torque is multiplied by the same factor (minus small losses).", "torque-levers");
  G("reaction time|brake reaction time", "The time between a hazard appearing and the driver's foot starting to brake: about 0.7 s when expected, 1.25–1.5 s when it is a surprise.", "stopping-distance");
  G("thinking distance|reaction distance", "The distance a car covers at full speed during the driver's reaction time: speed times reaction time.", "stopping-distance");
  G("braking distance", "The distance a car covers from the moment the brakes act until it stops: speed squared divided by twice the deceleration.", "stopping-distance");
  G("stopping distance", "Thinking distance plus braking distance: the whole distance from seeing a hazard to standing still.", "stopping-distance");
  G("deceleration", "The rate at which speed falls, in m/s²; a hard stop on a dry road is about 8–10 m/s² (0.8–1 g).", "stopping-distance");
  G("two-second gap|two-second rule", "The minimum following gap on fast roads: let at least two seconds pass between the car ahead passing a mark and you passing it; double it in the wet.", "stopping-distance");
  G("four-stroke cycle|four-stroke engine|Otto cycle", "The engine cycle of intake, compression, power and exhaust strokes, taking two crankshaft turns; used by almost all petrol car engines.", "four-stroke-cycle");
  G("top dead centre|top dead center|TDC", "The piston's highest position, where it stops for an instant and reverses: the cylinder volume is smallest.", "four-stroke-cycle");
  G("bottom dead centre|bottom dead center|BDC", "The piston's lowest position, where the cylinder volume is largest.", "four-stroke-cycle");
  G("crankshaft", "The engine shaft with offset crank pins that turns the pistons' up-and-down motion into rotation.", "four-stroke-cycle");
  G("connecting rod|con rod", "The rod that links a piston (at the gudgeon pin) to the crankshaft's crank pin.", "four-stroke-cycle");
  G("piston", "The sliding plug in a cylinder that the gas pressure pushes on; its motion is passed to the crankshaft by the connecting rod.", "four-stroke-cycle");
  G("intake valve|inlet valve", "The valve in the cylinder head that opens to let air (and fuel) into the cylinder during the intake stroke.", "four-stroke-cycle");
  G("exhaust valve", "The valve in the cylinder head that opens to let burnt gas out of the cylinder during the exhaust stroke.", "four-stroke-cycle");
  G("spark plug", "The part screwed into the cylinder head whose electrode gap sparks to ignite the compressed charge in a petrol engine.", "four-stroke-cycle");
  G("spark advance|ignition timing|spark timing", "How many crank degrees before top dead centre the spark fires; set so the pressure peaks shortly after top dead centre.", "four-stroke-cycle");
  G("MBT|minimum advance for best torque", "The spark timing that gives the most torque from a given charge; advancing further only raises pressure and knock risk.", "four-stroke-cycle");
  G("compression ratio", "The cylinder volume with the piston at the bottom divided by the volume left at the top; about 10–13 : 1 for petrol engines, 15–20 : 1 for diesels.", "four-stroke-cycle");
  G("swept volume|engine displacement|cubic capacity", "The volume the pistons sweep in one stroke, summed over all cylinders: bore area times stroke times number of cylinders.", "four-stroke-cycle");
  G("pressure–volume diagram|p–V diagram|indicator diagram", "A plot of cylinder pressure against cylinder volume over one engine cycle; the area of the loop is the work the cycle does.", "four-stroke-cycle");
  G("mean effective pressure|BMEP|IMEP|brake mean effective pressure|indicated mean effective pressure", "The steady pressure that, acting on the pistons for one stroke, would do the same work as one real cycle: work per cycle divided by displacement. A size-free measure of how hard an engine works.", "torque-power-curves");
  G("pumping work|pumping loss", "The work a piston spends pulling air in past a part-closed throttle and pushing exhaust out; it is why petrol engines are least efficient at light load.", "four-stroke-cycle");
  G("throttle valve|throttle", "The valve in the intake that controls how much air a petrol engine breathes, and so its power.", "four-stroke-cycle");
  G("intake manifold|manifold pressure", "The pipes that lead air from the throttle to each cylinder; the pressure inside drops to about 0.3 bar at idle.", "four-stroke-cycle");
  G("engine knock|pinking", "Self-ignition of the unburnt end of the charge before the flame reaches it: a sharp pressure spike that sounds like metallic rattling and can damage pistons.", "four-stroke-cycle");
  G("knock sensor", "A small vibration sensor on the engine block that hears knock, so the engine management can retard the spark.", "four-stroke-cycle");
  G("Wiebe function|Wiebe curve", "An S-shaped formula for the fraction of the charge burnt against crank angle, widely used in engine simulation.", "four-stroke-cycle");
  G("redline", "The highest engine speed the maker allows, marked in red on the rev counter; the engine management cuts fuel above it.", "torque-power-curves");
  G("dynamometer|dyno|chassis dyno", "A test machine that loads an engine (or the car's driven wheels) and measures torque at each speed, from which power is calculated.", "torque-power-curves");
  G("horsepower|bhp|brake horsepower", "An old unit of power: 1 hp = 745.7 W (mechanical); the metric horsepower (PS) is 735.5 W. \"Brake\" means measured at the crankshaft.", "torque-power-curves");
  G("camshaft", "A shaft with egg-shaped cams that open and close the valves at the right moments; its profile decides at which rpm the engine breathes best.", "torque-power-curves");
  G("turbocharger|turbo", "A compressor driven by a turbine in the exhaust that forces extra air into the engine, raising its torque.", "torque-power-curves");

  window.GLOSSARY = out;
})();
