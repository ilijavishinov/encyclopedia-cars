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
  G("contact patch", "The palm-sized area of a tyre that touches the road at any moment; every force between car and road passes through the four contact patches.", "tyre-slip-curve");
  G("torque|moment of force", "The turning effect of a force: the force times its lever arm, measured in newton metres (N·m; 1 N·m = 0.738 lb·ft).", "torque-levers");
  G("lever arm|moment arm", "The perpendicular distance from the pivot to the line along which a force acts; torque is force times lever arm.", "torque-levers");
  G("wheel brace|lug wrench", "The L- or cross-shaped spanner supplied with a car for loosening and tightening its wheel nuts.", "torque-levers");
  G("torque wrench", "A wrench that shows or limits the torque applied, used to tighten wheel nuts and engine bolts to the value in the manual.", "torque-levers");
  G("final drive|final drive ratio", "The last fixed gear reduction in a car's drivetrain, usually inside the differential, multiplying torque (and dividing speed) by about 3 to 4.5 on the way to the wheels.", "gear-ratios-road-speed");
  G("gear ratio", "How many turns the input of a gear pair makes for one turn of its output; torque is multiplied by the same factor (minus small losses).", "gear-ratios-road-speed");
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

  G("road load|driving resistance", "Everything that holds a moving car back: the tyres' rolling resistance, the slope of the road and air drag, which grows with the square of the speed.", "gear-ratios-road-speed");
  G("rolling resistance", "The force a rolling tyre needs to keep rolling, mostly lost to the rubber flexing as it passes through the contact patch: about 1 per cent of the car's weight.", "gear-ratios-road-speed");
  G("drag coefficient", "A number (no unit) for how slippery a body's shape is in the air: about 0.25–0.35 for modern cars. Air drag is half the air density times the drag coefficient, the frontal area and the speed squared.", "gear-ratios-road-speed");
  G("overdrive", "A top gear so tall that the engine turns slower than the gearbox output (ratio below 1) and often cannot reach its power peak; it saves fuel when cruising.", "gear-ratios-road-speed");
  G("synchromesh|synchro ring", "Small cone clutches in a manual gearbox that match the speeds of a gear and its shaft before the teeth engage, so gears change without grating.", "gear-ratios-road-speed");
  G("mass factor|rotating-mass factor", "How much heavier a car seems when accelerating because its engine, gears and wheels must be spun up too: about 1.05 in top gear and up to 1.5 in first.", "gear-ratios-road-speed");

  G("bite point|biting point", "The pedal position at which a clutch starts to pass torque: the plates touch and begin to drive the car while still slipping.", "clutch");
  G("diaphragm spring|Belleville spring", "A dished steel disc with radial fingers that clamps a car clutch; pressing the fingers in the middle lifts its outer rim and releases the clamp.", "clutch");
  G("pressure plate", "The heavy ring in a clutch that the spring pushes against the friction disc, clamping it to the flywheel.", "clutch");
  G("release bearing|throw-out bearing", "The bearing that the clutch pedal pushes against the turning fingers of the diaphragm spring to release the clutch.", "clutch");
  G("friction disc|clutch disc|clutch plate", "The disc with friction facings on both sides, splined to the gearbox shaft, that the clutch clamps between flywheel and pressure plate.", "clutch");
  G("flywheel", "A heavy disc on the end of the crankshaft that smooths the engine's pulses and carries the friction face of the clutch.", "clutch");
  G("dual-mass flywheel", "A flywheel split into two masses joined by springs, which filter the engine's torque pulses before they reach the gearbox.", "clutch");
  G("moment of inertia", "How hard it is to change something's turning speed: the rotating counterpart of mass, in kg·m².", "clutch");

  G("differential|open differential", "The gear set in the middle of a driven axle that lets the two wheels turn at different speeds in a bend while giving each the same torque.", "differential");
  G("spider gear|differential pinion", "One of the small bevel gears on the cross pin inside a differential; it spins on its pin only when the two wheels turn at different speeds.", "differential");
  G("side gear", "The bevel gear in a differential that drives one half shaft and its wheel; the spider gears mesh with both side gears.", "differential");
  G("ring gear|crown wheel", "The large gear of the final drive, bolted to the differential's cage and driven by the pinion from the gearbox.", "differential");
  G("track width", "The distance between the centres of the left and right wheels of one axle: about 1.5 m on a car.", "differential");
  G("limited-slip differential|LSD", "A differential that sends more torque to the wheel with more grip, using clutches, special gears or a viscous coupling, up to a set bias ratio.", "differential");
  G("traction control", "An electronic system that stops a driven wheel from spinning by braking it and reducing engine torque.", "differential");

  G("slip ratio|wheel slip|brake slip", "How much slower (braking) or faster (driving) a tyre's tread moves than the road beneath it, as a share of the road speed: 0 for free rolling, 100 per cent for a locked wheel.", "tyre-slip-curve");
  G("Magic Formula|Pacejka formula", "The standard empirical tyre model (Bakker, Nyborg and Pacejka, 1987): a sine of an arctangent with four fitted coefficients that reproduces measured tyre force curves.", "tyre-slip-curve");
  G("slip stiffness", "How quickly a tyre's braking or driving force rises with slip at small slip: the slope at the start of the slip curve, in newtons per unit of slip.", "tyre-slip-curve");
  G("brush model", "A simple tyre model in which the tread is a row of elastic bristles that stick to the road at the front of the contact patch and slide towards the rear.", "tyre-slip-curve");
  G("ABS|anti-lock braking system|anti-lock brakes", "Anti-lock brakes: wheel-speed sensors spot a wheel about to lock and valves pulse its brake pressure, keeping the tyre near its peak grip and the car steerable.", "abs");

  G("slip angle", "The angle between the direction a wheel points and the direction it actually travels; a cornering tyre needs a few degrees of it to push sideways.", "slip-angle");
  G("cornering stiffness", "How much side force a tyre builds per degree (or radian) of slip angle at small angles: about 900 N per degree for a car tyre carrying 4 kN.", "slip-angle");
  G("pneumatic trail", "How far behind the centre of the contact patch a tyre's side force acts; it shrinks as the patch starts to slide.", "slip-angle");
  G("self-aligning torque|aligning torque", "The torque from a cornering tyre's side force acting behind the patch centre; it turns the wheel back towards straight ahead and gives the steering its feel.", "slip-angle");
  G("lateral force|cornering force|side force", "The sideways force between a tyre and the road that makes a car follow a bend.", "slip-angle");

  G("quarter-car model|quarter-car", "A model of one corner of a car: the body's share of the mass on the suspension spring and damper, above the wheel's mass standing on the springy tyre; the standard first tool for ride comfort and road holding.", "quarter-car-suspension");
  G("sprung mass", "The part of a car carried by the springs: body, engine, passengers and luggage; about 250–450 kg per corner in a family car.", "quarter-car-suspension");
  G("unsprung mass", "The parts below the springs that move with the wheel: wheel, tyre, brake, hub and part of the suspension arms, about 35–50 kg per corner; the lighter they are, the better the wheel follows the road.", "quarter-car-suspension");
  G("damper|shock absorber", "A sealed tube of oil with a piston and small valves that resists being moved quickly, turning the energy of the bouncing into heat so that body and wheel stop oscillating.", "quarter-car-suspension");
  G("spring rate|spring stiffness", "How many newtons it takes to compress a spring by one metre (N/m); a car's suspension springs give about 15–40 kN/m at the wheel.", "quarter-car-suspension");
  G("ride rate", "The combined stiffness of the suspension spring and the tyre acting in series; with the body's mass it sets how fast the body bounces.", "quarter-car-suspension");
  G("wheel hop", "The fast up-and-down shaking of a wheel between the stiff tyre and the suspension spring, at about 10–15 Hz; it makes the tyre's load on the road swing.", "quarter-car-suspension");
  G("damping ratio", "How strongly an oscillation is damped compared with the amount that would just stop it overshooting (a ratio of 1); car bodies use about 0.2–0.4.", "quarter-car-suspension");
  G("anti-roll bar|sway bar|stabiliser bar|stabilizer bar", "A torsion bar linking the left and right wheels of an axle that resists body roll in bends; a stiffer bar at the front moves load transfer to the front tyres and adds understeer.", "understeer-oversteer");
  G("rack-and-pinion|rack and pinion|steering rack", "Steering gear in which a small gear (the pinion) on the steering column slides a toothed bar (the rack) sideways; tie rods at its ends swing the front wheels.", "rack-and-pinion");
  G("steering ratio", "How many degrees the steering wheel turns for each degree the front wheels turn: typically about 12 to 18 to 1.", "rack-and-pinion");
  G("tie rod|track rod", "The rod linking an end of the steering rack to the steering arm on a wheel's hub, with a ball joint at each end.", "rack-and-pinion");
  G("steering arm", "The short lever on a front wheel's hub that the tie rod pushes and pulls to swing the wheel about its pivot.", "rack-and-pinion");
  G("kingpin axis|steering axis|kingpin", "The line about which a front wheel swings when it is steered; on modern cars it runs through the upper and lower ball joints (once it was a single pin, the kingpin).", "rack-and-pinion");
  G("Ackermann geometry|Ackermann steering", "Steering-linkage geometry that turns the inner front wheel further than the outer one, so both roll around the same centre in a slow turn without scrubbing.", "rack-and-pinion");
  G("turning circle|turning diameter", "The diameter of the smallest circle a car can drive, measured kerb to kerb at the outer front tyre: about 10–12 m for a family car.", "rack-and-pinion");
  G("full lock|lock to lock", "Full lock is as far as the front wheels can be turned, set by end stops in the steering rack; lock to lock is the number of steering-wheel turns from full left to full right, typically 2.5 to 3.5.", "rack-and-pinion");
  G("power steering|electric power steering|hydraulic power steering", "Assistance that adds to the driver's steering force, from a hydraulic pump or, in most modern cars, an electric motor on the column or the rack.", "rack-and-pinion");
  G("wheelbase", "The distance between the centres of the front and rear wheels; a longer wheelbase gives a larger turning circle and a calmer ride.", "rack-and-pinion");
  G("understeer|understeering", "When the front tyres need more slip angle than the rears, so the car turns less than the steering asks for and runs wide; road cars are tuned to understeer gently.", "understeer-oversteer");
  G("oversteer|oversteering", "When the rear tyres need more slip angle than the fronts, so the car turns more than the steering asks for and the tail swings out; near the limit it can end in a spin.", "understeer-oversteer");
  G("understeer gradient", "How many degrees of extra steering a car needs for each g of sideways acceleration in a steady bend: positive for understeer, negative for oversteer.", "understeer-oversteer");
  G("yaw rate|yaw", "Yaw is a car's rotation about a vertical axis, as when it turns into a bend or spins; the yaw rate is how fast it rotates (degrees or radians per second).", "understeer-oversteer");
  G("bicycle model|single-track model", "A vehicle model that merges the two wheels of each axle into one, so the car becomes a bicycle; the standard way to explain understeer, oversteer and the response to steering.", "understeer-oversteer");
  G("body slip angle|sideslip angle", "The angle between where a car points and the direction its centre of gravity is actually moving.", "understeer-oversteer");
  G("critical speed", "For an oversteering car, the speed above which it becomes unstable and would spin from the smallest steering input.", "understeer-oversteer");
  G("countersteer|counter-steer|countersteering", "Steering the front wheels towards the direction a sliding tail is going, to catch an oversteering car.", "understeer-oversteer");
  G("electronic stability control|ESC|ESP|stability control", "A system that compares the car's yaw rate with the one the steering asks for and brakes single wheels (and cuts engine torque) to stop it understeering or oversteering; first sold in 1995.", "understeer-oversteer");
  G("load transfer|weight transfer", "The shift of load between the tyres when a car brakes, accelerates or corners: in a bend the outer tyres carry more and the inner ones less.", "understeer-oversteer");
  G("master cylinder|tandem master cylinder", "The cylinder at the pedal end of the brake system, where pistons pushed by the pedal turn force into fluid pressure; a tandem one has two pistons feeding two separate circuits.", "brake-hydraulics");
  G("brake booster|vacuum booster|brake servo", "A large round chamber between pedal and master cylinder that uses the pressure difference between engine vacuum and outside air (or an electric pump) to multiply the driver's force several times.", "brake-hydraulics");
  G("brake caliper|caliper|floating caliper", "The clamp around a brake disc: fluid pressure pushes its piston or pistons, which press the pads onto both faces of the disc.", "brake-hydraulics");
  G("brake pad", "A friction block that the caliper presses onto the disc; pads wear down and are replaced at services.", "brake-hydraulics");
  G("brake disc|brake rotor|disc brake", "The steel disc that turns with the wheel and is squeezed by the pads; it turns the car's movement into heat.", "brake-hydraulics");
  G("brake fluid", "The glycol-based liquid (DOT 3, 4 or 5.1) that carries the pressure to the brakes; it absorbs water over the years, which lowers its boiling point, so it is replaced about every two years.", "brake-hydraulics");
  G("dual-circuit brakes|dual circuit|diagonal split", "Brakes split into two independent hydraulic circuits (front and rear, or diagonally), so that a single leak still leaves half of the braking.", "brake-hydraulics");
  G("pedal ratio", "The lever ratio of the brake pedal: how many times larger the force on the pushrod is than the force of your foot (about 4).", "brake-hydraulics");
  G("Pascal's law|Pascal's principle", "Pressure applied to a liquid in a closed system acts equally everywhere in it: force divided by area at one piston becomes pressure times area at another.", "brake-hydraulics");
  G("line pressure|brake pressure", "The fluid pressure in the brake pipes, up to about 100–150 bar in a hard stop.", "brake-hydraulics");
  G("tone ring|toothed ring|reluctor ring", "A ring of teeth or magnetic poles that turns with the wheel; a sensor beside it counts them passing to measure the wheel's speed.", "abs");
  G("hydraulic modulator|ABS unit|hydraulic unit", "The block of valves, pump and accumulators between the master cylinder and the brakes that lets ABS, traction control and stability control raise, hold and release the pressure at each wheel.", "abs");
  G("cadence braking", "Pumping the brake pedal about once a second to keep the wheels from locking in a car without ABS; with ABS it only throws braking away.", "abs");

  window.GLOSSARY = out;
})();
