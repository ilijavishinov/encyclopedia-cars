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
  G("spark plug", "The part screwed into the cylinder head whose electrode gap sparks to ignite the compressed charge in a petrol engine.", "ignition-system");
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
  G("turbocharger|turbo", "A compressor driven by a turbine in the exhaust that forces extra air into the engine, raising its torque.", "turbocharger");

  G("fuel injector|injector", "An electrically opened valve with a fine nozzle that sprays petrol into the intake port or the cylinder; the engine computer meters fuel by how long it holds it open.", "fuel-injection");
  G("ECU|engine control unit|engine computer", "The engine's computer: it reads the sensors (air flow, rpm, temperatures, oxygen in the exhaust) and sets the injection, the spark timing and more for every cycle.", "fuel-injection");
  G("lambda|excess-air ratio", "The air actually in the cylinder divided by the air the fuel needs to burn completely: λ = 1 is the exact (stoichiometric) mixture, below 1 rich, above 1 lean.", "fuel-injection");
  G("stoichiometric|stoichiometric ratio|air–fuel ratio", "The exact mixture in which all the fuel and all the oxygen burn: about 14.7 kg of air per kg of petrol.", "fuel-injection");
  G("port injection|port fuel injection|multi-point injection", "Fuel injection into each cylinder's intake port, onto the back of the intake valve, at about 3–5 bar.", "fuel-injection");
  G("direct injection|GDI|gasoline direct injection", "Fuel injection straight into the combustion chamber at about 100–350 bar for petrol (over 2,000 bar in modern diesels).", "fuel-injection");
  G("pulse width|injection time", "How long the injector stays open on each cycle, in milliseconds; the fuel delivered is proportional to it.", "fuel-injection");
  G("duty cycle", "The fraction of each cycle an injector is held open; near 80–85 per cent a port injector has reached its limit.", "fuel-injection");
  G("fuel rail", "The pipe that feeds the injectors of all cylinders with fuel at the system pressure.", "fuel-injection");
  G("oxygen sensor|lambda sensor|lambda probe", "A sensor in the exhaust that measures the oxygen left over, so the engine computer can correct the mixture towards λ = 1.", "fuel-injection");
  G("air-mass meter|mass airflow sensor|MAF sensor", "A sensor in the intake that measures the mass of air flowing into the engine, usually from how much a heated wire or film is cooled.", "fuel-injection");
  G("catalytic converter|three-way catalyst", "The exhaust part whose precious-metal coating turns carbon monoxide, unburnt fuel and nitrogen oxides into CO₂, water and nitrogen; it works well only near λ = 1.", "fuel-injection");
  G("carburettor|carburetor", "The pre-injection way of mixing fuel: air speeding through a narrow throat sucks petrol from a jet roughly in proportion to the airflow.", "fuel-injection");

  G("ignition coil|coil-on-plug|coil pack", "A transformer with a primary winding of a few hundred turns and a secondary of tens of thousands: switching off its primary current makes the 20–40 kV that fires a spark plug.", "ignition-system");
  G("dwell|dwell time", "How long the ignition coil's primary current is switched on before each spark, about 1.5–3 ms; it decides how much energy the coil stores.", "ignition-system");
  G("breakdown voltage|sparking voltage|required voltage", "The voltage at which the gas in a spark-plug gap stops insulating and a spark jumps; it grows with the gap and the gas density, about 10–30 kV in a running engine.", "ignition-system");
  G("Paschen's law", "The rule that the breakdown voltage of a gas gap depends on the gas pressure (strictly, density) times the gap length.", "ignition-system");
  G("magneto", "A small generator driven by the engine that makes its own ignition current, with no battery; Bosch's high-voltage magneto of 1902 made the modern spark plug practical.", "ignition-system");
  G("distributor", "The rotating switch of older ignition systems that sent the high voltage of a single coil to each cylinder's spark plug in turn.", "ignition-system");
  G("contact-breaker points|breaker points", "The cam-opened switch that interrupted the ignition coil's current in older cars, before transistors took over.", "ignition-system");
  G("misfire", "A cycle in which the charge in a cylinder does not burn (or burns badly), felt as a jerk or stumble; the engine computer counts misfires and flashes the check-engine light when there are many.", "ignition-system");
  G("ignition reserve|available voltage", "How far the highest voltage the ignition coil can make lies above the voltage the spark-plug gap needs; a worn plug eats the reserve, and the spark fails at full load first.", "ignition-system");

  G("boost|boost pressure", "How far a turbocharger or supercharger raises the intake pressure above the outside air, usually given in bar or psi: 1 bar of boost means about twice atmospheric pressure.", "turbocharger");
  G("wastegate", "A valve that lets part of the exhaust bypass a turbocharger's turbine once the boost reaches its target, so the turbo cannot spin faster and over-boost the engine.", "turbocharger");
  G("turbo lag", "The delay between opening the throttle and getting full boost, while the exhaust spins the turbocharger up to speed; worst at low rpm.", "turbocharger");
  G("intercooler|charge-air cooler", "A radiator between a turbocharger and the engine that cools the compressed (and so heated) air, making it denser.", "turbocharger");
  G("variable-geometry turbine|VGT|variable-geometry turbocharger", "A turbocharger whose turbine inlet has movable guide vanes: narrowed at low exhaust flow to spin the turbo up quickly, opened at high flow.", "turbocharger");
  G("downsizing", "Replacing a large engine with a smaller turbocharged one of similar power, which wastes less fuel on friction and pumping when cruising.", "turbocharger");
  G("volumetric efficiency", "How fully the cylinders fill on each intake stroke, compared with their swept volume filled with air at the intake conditions; about 0.8–0.95 at full throttle without boost.", "turbocharger");
  G("back pressure|exhaust back pressure", "The pressure in the exhaust ahead of the turbine or silencer that the pistons have to push against on the exhaust stroke.", "turbocharger");

  G("viscosity|dynamic viscosity|kinematic viscosity", "How thick (resistant to flow) a fluid is; engine oil's viscosity falls about fiftyfold between 0 °C and 100 °C. Dynamic viscosity is in mPa·s, kinematic (dynamic ÷ density) in mm²/s.", "lubrication-oil");
  G("plain bearing|journal bearing|bearing shell", "A bearing in which a shaft (the journal) turns inside a smooth shell, separated only by an oil film; crankshaft and connecting-rod bearings are of this kind.", "lubrication-oil");
  G("hydrodynamic lubrication|full-film lubrication", "Lubrication in which the moving surfaces drag oil into a narrowing gap and build enough pressure to keep the surfaces completely apart.", "lubrication-oil");
  G("mixed lubrication", "The regime in which the oil film carries part of the load and the highest surface bumps touch through it; friction and wear rise.", "lubrication-oil");
  G("boundary lubrication", "The regime in which the surfaces touch and only thin layers of oil additives stop them from welding; friction coefficient about 0.1.", "lubrication-oil");
  G("Stribeck curve", "The plot of friction coefficient against viscosity × speed ÷ load: high at low speed (boundary), a minimum where the film just forms, then rising slowly (hydrodynamic).", "lubrication-oil");
  G("Hersey number", "Viscosity times speed divided by bearing pressure, the horizontal axis of the Stribeck curve.", "lubrication-oil");
  G("Reynolds equation", "Osborne Reynolds's 1886 equation for the pressure in a thin viscous film between moving surfaces; the basis of all bearing design.", "lubrication-oil");
  G("SAE viscosity grade|SAE J300|multigrade oil", "The oil classification such as 5W-30: the number before W limits the cold viscosity, the number after sets the viscosity at 100 °C and 150 °C.", "lubrication-oil");
  G("oil pump", "The engine-driven pump that draws oil from the sump and pushes it through the filter and drillings to the bearings, at about 1–5 bar.", "lubrication-oil");
  G("oil pressure warning light|oil-pressure light", "The red oil-can light, switched by a pressure switch at about 0.3–0.5 bar: if it comes on while driving, stop the engine as soon as safely possible.", "lubrication-oil");
  G("relief valve|pressure relief valve", "A spring-loaded valve that opens to cap a pressure, for example the oil pressure with thick cold oil.", "lubrication-oil");
  G("dipstick", "The steel blade in the engine with MIN and MAX marks, pulled out (engine off, car level) to check the oil level.", "lubrication-oil");

  G("coolant|antifreeze", "The liquid in the cooling system: water with ethylene glycol (often 50/50) and corrosion inhibitors, which lowers the freezing point to about −37 °C and raises the boiling point.", "cooling-system");
  G("thermostat", "The temperature-operated valve between engine and radiator: shut while the engine is cold, opening from about 85–95 °C to hold the working temperature.", "cooling-system");
  G("wax pellet|wax thermostat", "The heart of a car thermostat: a capsule of wax that expands strongly as it melts and pushes the valve open; invented by Sergius Vernet in 1934.", "cooling-system");
  G("radiator", "The heat exchanger at the front of the car: coolant flows through thin tubes with fins, and air flowing through carries the heat away.", "cooling-system");
  G("water pump|coolant pump", "The pump, usually driven by the engine's belt (sometimes electric), that circulates coolant through engine and radiator.", "cooling-system");
  G("pressure cap|radiator cap", "The cap that holds the cooling system at about 1 bar above atmospheric when hot, raising the coolant's boiling point to about 125–130 °C; never open it on a hot engine.", "cooling-system");
  G("expansion tank|coolant reservoir", "The translucent tank that takes up the coolant as it expands when hot and shows the level between MIN and MAX marks.", "cooling-system");
  G("cooling fan|radiator fan", "The (usually electric) fan that pulls air through the radiator when the car is slow or stopped, switched by the coolant temperature.", "cooling-system");
  G("thermosiphon", "Circulation without a pump: hot water rises and cool water sinks; used by early cars' cooling systems.", "cooling-system");
  G("overheating", "Coolant temperature rising past the normal range because more heat comes in than the radiator can remove; stop and switch off before the engine is damaged.", "cooling-system");

  window.GLOSSARY = out;
})();
