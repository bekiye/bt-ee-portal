// src/data/subjects/physics.js

export const physicsQuestions = [
  // --- SECTION I: MECHANICS, FORCES & ELASTICITY (1 - 15) ---
  {
    id: "p_q1",
    question: "The top end of a $6\\text{ m}$ long and $3 \\times 10^{-6}\\text{ m}^2$ cross-sectional area wire is attached to a ceiling, and the wire is suspended vertically downward. If a $120\\text{ kg}$ mass is attached to the bottom end of the wire, and the wire's Young's modulus is $6 \\times 10^{10}\\text{ N/m}^2$, what will be the change in length of the wire? (Take $g = 10\\text{ m/s}^2$).",
    options: ["$0.05\\text{ m}$", "$0.04\\text{ m}$", "$0.06\\text{ m}$", "$0.02\\text{ m}$"],
    correctAnswer: "$0.04\\text{ m}$",
    explanation: "Using Young's modulus formula: $Y = \\frac{F \\cdot L_0}{A \\cdot \\Delta L} \\implies \\Delta L = \\frac{F \\cdot L_0}{A \\cdot Y}$. Here, $F = mg = 120 \\times 10 = 1200\\text{ N}$, $L_0 = 6\\text{ m}$, $A = 3 \\times 10^{-6}\\text{ m}^2$, and $Y = 6 \\times 10^{10}\\text{ N/m}^2$. Substituting these yields: $\\Delta L = \\frac{1200 \\times 6}{(3 \\times 10^{-6}) \\times (6 \\times 10^{10})} = \\frac{7200}{18 \\times 10^4} = \\frac{7200}{180,000} = 0.04\\text{ m}$."
  },
  {
    id: "p_q2",
    question: "A constant force of $250.0\\text{ N}$ is applied horizontally on a cargo box that lies on a horizontal, frictionless surface. If the box accelerates uniformly at a rate of $4.0\\text{ m/s}^2$, what is the mass of the box?",
    options: ["$125.0\\text{ kg}$", "$41.7\\text{ kg}$", "$10.4\\text{ kg}$", "$62.5\\text{ kg}$"],
    correctAnswer: "$62.5\\text{ kg}$",
    explanation: "According to Newton's Second Law of Motion: $F = m \\cdot a$. Solving for mass: $m = \\frac{F}{a} = \\frac{250.0\\text{ N}}{4.0\\text{ m/s}^2} = 62.5\\text{ kg}$."
  },
  {
    id: "p_q3",
    question: "A $25\\text{ kg}$ box is dragged across a rough horizontal $x$-$y$ plane from an initial position vector $\\vec{r}_1 = (1.3\\vec{i} + 1.4\\vec{j})\\text{ m}$ to a final position vector $\\vec{r}_2 = (8.3\\vec{i} + 2.9\\vec{j})\\text{ m}$ by a constant force vector $\\vec{F} = (4\\vec{i} - 6\\vec{j})\\text{ N}$. How much work is done on the box by this force?",
    options: ["$19.0\\text{ J}$", "$37.0\\text{ J}$", "$15.8\\text{ J}$", "$75.6\\text{ J}$"],
    correctAnswer: "$19.0\\text{ J}$",
    explanation: "First, calculate the displacement vector: $\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1 = (8.3 - 1.3)\\vec{i} + (2.9 - 1.4)\\vec{j} = (7\\vec{i} + 1.5\\vec{j})\\text{ m}$. Work is the dot product of force and displacement: $W = \\vec{F} \\cdot \\Delta\\vec{r} = (4 \\times 7) + (-6 \\times 1.5) = 28 - 9 = 19.0\\text{ J}$."
  },
  {
    id: "p_q4",
    question: "Consider two objects, A and B, where object A has exactly twice the mass of B ($m_A = 2m_B$). If object B is raised to a vertical height $h$ above the ground, and object A is raised to a height of $\\frac{h}{2}$, which of the following is correct regarding their gravitational potential energies?",
    options: [
      "The gravitational potential energy of A is equal to that of B.",
      "The gravitational potential energy of A is twice that of B.",
      "The gravitational potential energy of B is twice that of A.",
      "The gravitational potential energy of A is four times that of B."
    ],
    correctAnswer: "The gravitational potential energy of A is equal to that of B.",
    explanation: "Gravitational potential energy is calculated using $U = mgh$. For object B: $U_B = m_B \\cdot g \\cdot h$. For object A: $U_A = m_A \\cdot g \\cdot \\frac{h}{2} = (2m_B) \\cdot g \\cdot \\frac{h}{2} = m_B \\cdot g \\cdot h$. Thus, $U_A = U_B$."
  },
  {
    id: "p_q5",
    question: "A physical quantity that describes the structural deformation of materials, defined as the fractional change in length or volume, is known as:",
    options: ["Stress", "Strain", "Elasticity", "Density"],
    correctAnswer: "Strain",
    explanation: "Strain is a dimensionless quantity representing the deformation of a body under stress. It is calculated as the ratio of change in dimension (length or volume) to the original dimension. Stress is force per unit area."
  },
  {
    id: "p_q6",
    question: "A conservative force differs from a non-conservative force in that the work done by a:",
    options: [
      "conservative force along a closed path is non-zero, unlike that by a non-conservative force.",
      "conservative force is path-independent, unlike that by a non-conservative force.",
      "non-conservative force is path-independent, unlike that by a conservative force.",
      "non-conservative force along a closed path is zero, unlike that by a conservative force."
    ],
    correctAnswer: "conservative force is path-independent, unlike that by a non-conservative force.",
    explanation: "By definition, the work done by a conservative force (like gravity or electrostatic force) in moving an object between two points is completely independent of the path taken, and the work done along any closed loop is zero."
  },
  {
    id: "p_q7",
    question: "Starting from rest, a car accelerates uniformly for $400\\text{ m}$, then continues for $600\\text{ m}$ with a constant velocity. It then decelerates uniformly at a rate of $1\\text{ m/s}^2$ until it stops after traveling for another $200\\text{ m}$. What is the average velocity of the car for the entire trip?",
    options: ["$20.0\\text{ m/s}$", "$6.5\\text{ m/s}$", "$13.3\\text{ m/s}$", "$10.0\\text{ m/s}$"],
    correctAnswer: "$13.3\\text{ m/s}$",
    explanation: "During the deceleration phase: $v_f^2 = v_i^2 + 2ad \\implies 0 = v_i^2 + 2(-1)(200) \\implies v_i = 20\\text{ m/s}$ (which is also the constant velocity during phase 2). Time for phase 1 (acceleration from rest to $20\\text{ m/s}$ over $400\\text{ m}$): $d_1 = \\frac{v_i + v_f}{2}t_1 \\implies 400 = 10 t_1 \\implies t_1 = 40\\text{ s}$. Time for phase 2 (constant velocity of $20\\text{ m/s}$ over $600\\text{ m}$): $t_2 = 600/20 = 30\\text{ s}$. Time for phase 3 (deceleration to rest over $200\\text{ m}$): $d_3 = \\frac{v_i+v_f}{2}t_3 \\implies 200 = 10 t_3 \\implies t_3 = 20\\text{ s}$. Total distance $D = 400+600+200 = 1200\\text{ m}$. Total time $T = 40+30+20 = 90\\text{ s}$. Average velocity $v_{avg} = D/T = 1200/90 = 13.3\\text{ m/s}$."
  },
  {
    id: "p_q8",
    question: "If a student walks $100\\text{ m}$ due $37^\\circ$ North of East, and then turns and walks $120\\text{ m}$ directly South, what is the net displacement moved by the student? (Take $\\cos(37^\\circ) \\approx 0.8$, $\\sin(37^\\circ) \\approx 0.6$).",
    options: [
      "$220\\text{ m}, 53^\\circ\\text{ North of East}$",
      "$100\\text{ m}, 53^\\circ\\text{ North of East}$",
      "$220\\text{ m}, 37^\\circ\\text{ South of East}$",
      "$100\\text{ m}, 37^\\circ\\text{ South of East}$"
    ],
    correctAnswer: "$100\\text{ m}, 37^\\circ\\text{ South of East}$",
    explanation: "Break the first displacement into components: $x_1 = 100 \\cos(37^\\circ) = 80\\text{ m}$ (East), $y_1 = 100 \\sin(37^\\circ) = 60\\text{ m}$ (North). The second displacement is purely South: $x_2 = 0\\text{ m}$, $y_2 = -120\\text{ m}$. Summing components: $x_{net} = 80\\text{ m}$, $y_{net} = 60 - 120 = -60\\text{ m}$. Net magnitude $d = \\sqrt{80^2 + (-60)^2} = 100\\text{ m}$. The angle $\\theta = \\tan^{-1}(|y/x|) = \\tan^{-1}(60/80) = 37^\\circ$. Since $y$ is negative and $x$ is positive, the direction is $37^\\circ$ South of East."
  },
  {
    id: "p_q9",
    question: "For an athlete who runs on a track for a specified time interval, her total distance and displacement can be different because the total distance:",
    options: [
      "can be negative whereas displacement cannot be.",
      "is always less than the magnitude of displacement.",
      "can be zero whereas the displacement cannot be.",
      "is greater than the magnitude of displacement."
    ],
    correctAnswer: "is greater than the magnitude of displacement.",
    explanation: "Since displacement is the straight-line shortcut from start to end, its magnitude is always less than or equal to the actual path length (distance) traveled by the athlete along a curved track."
  },
  {
    id: "p_q10",
    question: "A collision between two particles is classified as:",
    options: [
      "elastic if the total kinetic energy is not conserved but the total momentum is conserved.",
      "elastic if both the total kinetic energy and momentum are conserved.",
      "inelastic if the total kinetic energy is conserved but the total momentum is not conserved.",
      "inelastic if both the total kinetic energy and momentum are conserved."
    ],
    correctAnswer: "elastic if both the total kinetic energy and momentum are conserved.",
    explanation: "In an elastic collision, both the total linear momentum and the total kinetic energy of the colliding system are conserved. In an inelastic collision, momentum is conserved, but kinetic energy is lost."
  },
  {
    id: "p_q11",
    question: "The velocity of car B with respect to a passenger in car A is $80\\text{ km/hr}$ towards the West. If the velocity of car A with respect to the ground is $30\\text{ km/hr}$ towards the East, what is the actual velocity of car B with respect to the ground?",
    options: [
      "$50\\text{ km/hr towards West}$",
      "$50\\text{ km/hr towards East}$",
      "$110\\text{ km/hr towards East}$",
      "$110\\text{ km/hr towards West}$"
    ],
    correctAnswer: "$50\\text{ km/hr towards West}$",
    explanation: "Let East be positive (+) and West be negative (-). $\\vec{v}_{A} = +30\\text{ km/h}$. The relative velocity $\\vec{v}_{B/A} = -80\\text{ km/h}$. Since $\\vec{v}_{B/A} = \vec{v}_B - \\vec{v}_A$, we solve for $\\vec{v}_B$: $\\vec{v}_B = \\vec{v}_{B/A} + \\vec{v}_A = -80 + (+30) = -50\\text{ km/h}$ (which means $50\\text{ km/hr towards West}$)."
  },
  {
    id: "p_q12",
    question: "Which of the following statements correctly describes the rotation of a rigid object around a fixed axis?",
    options: [
      "Angular acceleration is perpendicular to the plane of rotation and in the same direction to angular velocity if the rotation rate is increasing.",
      "Particles in the object that are closer to the axis will have different angular displacements from particles that are far from it.",
      "Particles in the object closer to the axis will have larger angular velocities than particles that are farther from the axis.",
      "Particles that are closer to the axis will have similar translational displacements to particles that are far from it."
    ],
    correctAnswer: "Angular acceleration is perpendicular to the plane of rotation and in the same direction to angular velocity if the rotation rate is increasing.",
    explanation: "In rotational dynamics, both the angular velocity vector and angular acceleration vector lie along the axis of rotation (which is perpendicular to the plane of rotation). If speed is increasing, they point in the same direction."
  },
  {
    id: "p_q13",
    question: "A position-time (displacement-time) graph represents the motion of a car along a straight line. The graph shows a straight line rising from $0\\text{ m}$ to $80\\text{ m}$ in $4\\text{ s}$, followed by a flat horizontal line from $4\\text{ s}$ to $8\\text{ s}$. What are the velocities of the car during the first $4$ seconds and the last $4$ seconds, respectively?",
    options: [
      "$0\\text{ m/s and } 20\\text{ m/s}$",
      "$20\\text{ m/s and } 0\\text{ m/s}$",
      "$20\\text{ m/s and } 20\\text{ m/s}$",
      "$10\\text{ m/s and } 0\\text{ m/s}$"
    ],
    correctAnswer: "$20\\text{ m/s and } 0\\text{ m/s}$",
    explanation: "The velocity is the slope of the displacement-time graph. For the first 4 seconds: $\\text{slope} = \\frac{80 - 0}{4 - 0} = 20\\text{ m/s}$. For the last 4 seconds, the line is flat, so the slope is $0\\text{ m/s}$ (representing a stationary car)."
  },
  {
    id: "p_q14",
    question: "If an arrow is drawn to scale to describe a given vector quantity, then which of the following is correct?",
    options: [
      "The length of the arrow corresponds directly to the vector's magnitude.",
      "The tail of the arrow stands for the terminal point of the vector.",
      "The length of the arrow corresponds to the vector's direction.",
      "The head represents the initial point of the vector."
    ],
    correctAnswer: "The length of the arrow corresponds directly to the vector's magnitude.",
    explanation: "By vector scaling rules, the physical length of the drawn arrow represents the magnitude of the vector, while the direction the arrow points shows the vector's direction."
  },
  {
    id: "p_q15",
    question: "A packed box of books of mass $3\\text{ kg}$ is lying on the surface of a $0.90\\text{ m}$ high table. If you pick it up and place it on a bookshelf $2.0\\text{ m}$ above the floor, the work done by you and by gravity, respectively, are: (Take $g = 10\\text{ m/s}^2$).",
    options: ["$-60\\text{ J and } 60\\text{ J}$", "$33\\text{ J and } -33\\text{ J}$", "$-33\\text{ J and } 33\\text{ J}$", "$60\\text{ J and } -60\\text{ J}$"],
    correctAnswer: "$33\\text{ J and } -33\\text{ J}$",
    explanation: "The vertical distance the box is raised is $h = 2.0 - 0.90 = 1.1\\text{ m}$. The work done by you (against gravity) is positive: $W_{you} = mgh = 3 \\times 10 \\times 1.1 = 33\\text{ J}$. The work done by gravity is negative since the force of gravity is downward while displacement is upward: $W_g = -mgh = -33\\text{ J}$."
  },

  // --- SECTION II: FLUID MECHANICS & THERMODYNAMICS (16 - 30) ---
  {
    id: "p_q16",
    question: "The speed of sound in air at $0\\,^\\circ\\text{C}$ is $331.0\\text{ m/s}$. What is the approximate speed of sound in air when the temperature rises to $27\\,^\\circ\\text{C}$?",
    options: ["$347.4\\text{ m/s}$", "$358.0\\text{ m/s}$", "$434.9\\text{ m/s}$", "$331.0\\text{ m/s}$"],
    correctAnswer: "$347.4\\text{ m/s}$",
    explanation: "Using the temperature approximation formula for the speed of sound: $v \\approx v_0 + 0.61 T_C = 331.0 + 0.61(27) = 331.0 + 16.47 = 347.47\\text{ m/s}$."
  },
  {
    id: "p_q17",
    question: "If the coefficients of thermal expansion of a material are designated by $\\alpha$ for the linear expansion, $\\beta$ for the surface (area) expansion, and $\\gamma$ for the volume expansion, these parameters are related as:",
    options: ["$\\gamma = 2\\alpha$", "$2\\beta = 3\\gamma$", "$3\\beta = 2\\gamma$", "$\\beta = 3\\alpha$"],
    correctAnswer: "$3\\beta = 2\\gamma$",
    explanation: "The coefficients relate as $\\beta \\approx 2\\alpha$ and $\\gamma \\approx 3\\alpha$. Solving for $\\alpha$ gives $\\alpha = \\frac{\\beta}{2} = \\frac{\\gamma}{3}$. Cross-multiplying yields $3\\beta = 2\\gamma$."
  },
  {
    id: "p_q18",
    question: "A stream of water flowing from a wide river enters a narrower and shallower gate of a lake. Which of the following statements is true regarding this flow?",
    options: [
      "The speed of the water decreases as it enters the gate of the lake.",
      "The speed of the water increases as it enters the gate of the lake.",
      "The density of the water entering the lake is higher than the water leaving the river.",
      "The volume of the water entering the lake is higher than the water leaving the river."
    ],
    correctAnswer: "The speed of the water increases as it enters the gate of the lake.",
    explanation: "According to the equation of continuity for fluids ($A_1 v_1 = A_2 v_2$), when the cross-sectional area of flow ($A$) decreases, the flow velocity ($v$) must increase to maintain a constant mass flow rate."
  },
  {
    id: "p_q19",
    question: "Three different shapes of containers are filled with water at different levels and opened to the atmosphere. Container A is wide, B is a narrow vertical tube, and C is a spherical bulb. If the water level in the narrow tube B is significantly higher than the other two, at which point at the bottom of the containers does a student measure the highest hydrostatic pressure?",
    options: ["At point B", "At point C", "At point D", "At point A"],
    correctAnswer: "At point B",
    explanation: "The hydrostatic pressure in a fluid at rest depends entirely on the height of the fluid column above it, according to the equation $P = \\rho g h$. Since container B has the highest water level, the pressure at its bottom is the greatest."
  },
  {
    id: "p_q20",
    question: "A $200\\text{ g}$ piece of ice at $0\\,^\\circ\\text{C}$ is placed in a certain amount of water at $20\\,^\\circ\\text{C}$. This system is placed in an insulated container of negligible heat capacity. What is the minimum mass of water required to completely melt all the ice? (Take the latent heat of fusion of ice $L_f = 3.33 \\times 10^5\\text{ J/kg}$ and specific heat capacity of water $c_w = 4186\\text{ J/(kg}\\cdot\\,^\\circ\\text{C)}$).",
    options: ["$666\\text{ g}$", "$200\\text{ g}$", "$400\\text{ g}$", "$795\\text{ g}$"],
    correctAnswer: "$795\\text{ g}$",
    explanation: "The heat absorbed by ice to melt completely is $Q_{in} = m_{ice} L_f = 0.200\\text{ kg} \\times (3.33 \\times 10^5\\text{ J/kg}) = 66,600\\text{ J}$. This heat is supplied by the water as it cools from $20\\,^\\circ\\text{C}$ to a minimum of $0\\,^\\circ\\text{C}$: $Q_{out} = m_w c_w \\Delta T = m_w \\times 4186 \\times 20 = 83,720 m_w$. Setting heat gained equal to heat lost: $83,720 m_w = 66,600 \\implies m_w = \\frac{66,600}{83,720} \\approx 0.795\\text{ kg} = 795\\text{ g}$."
  },
  {
    id: "p_q21",
    question: "Which of the following statements correctly describes heat?",
    options: [
      "It is the form of energy that transfers between two systems when they are brought into thermal contact due to a temperature difference.",
      "It is the form of energy which is stored in an object and increases as the temperature increases.",
      "It is a property of a physical system which is related to the average kinetic energy of the particles of the system.",
      "It is a form of energy that transfers between two systems by doing work in the process to achieve mechanical equilibrium."
    ],
    correctAnswer: "It is the form of energy that transfers when two objects of different temperatures are brought into thermal contact.",
    explanation: "Heat is thermal energy in transit. It transfers spontaneously from a higher-temperature object to a lower-temperature object when they are in thermal contact."
  },
  {
    id: "p_q22",
    question: "The upward buoyant force experienced by an object partially or fully submerged in a fluid is directly equal to which of the following?",
    options: [
      "The total weight of the submerged object",
      "The weight of the fluid volume displaced by the object",
      "The pressure exerted by the fluid at that depth",
      "The total surface area of the submerged object"
    ],
    correctAnswer: "The weight of the fluid volume displaced by the object",
    explanation: "According to Archimedes' Principle, any object submerged in a fluid experiences an upward buoyant force equal in magnitude to the weight of the fluid displaced by the object."
  },
  {
    id: "p_q23",
    question: "To determine the specific heat capacity of a solid, we can use an electrical method. This method involves:",
    options: [
      "mixing cold water and the solid in a calorimeter.",
      "supplying heat energy to the solid for a known time by an electrical heater of known power.",
      "measuring the resistance of the solid under constant voltage.",
      "using a mixture method with an unknown heating time."
    ],
    correctAnswer: "supplying heat energy to the solid for a known time by an electrical heater of known power.",
    explanation: "In the electrical method, heat energy ($Q = P \\cdot t$) is supplied to a solid block by an electrical heater of known power ($P$) over a measured time interval ($t$). Measuring the temperature change allows calculation of the specific heat capacity ($c$)."
  },
  {
    id: "p_q24",
    question: "A barrel of height $H$ is fully filled with water. A small hole is drilled at a height $h$ above the ground, allowing water to project out horizontally at speed $v$. At what horizontal distance $x$ from the base does the spilled water strike the ground?",
    options: [
      "$x = v \\sqrt{\\frac{2(H - h)}{g}}$",
      "$x = v \\sqrt{g}$",
      "$x = v \\sqrt{\\frac{g}{H}}$",
      "$x = v \\sqrt{\\frac{2h}{g}}$"
    ],
    correctAnswer: "$x = v \\sqrt{\\frac{2h}{g}}$",
    explanation: "Once water escapes, it acts as a projectile. The time of flight is determined by the height of the hole above the ground ($h$): $h = \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\frac{2h}{g}}$. The horizontal distance traveled is $x = v \\cdot t = v \\sqrt{\\frac{2h}{g}}$."
  },
  {
    id: "p_q25",
    question: "Which of the following lists contains only simple machines?",
    options: [
      "Gas-cylinder, Wedge, Screw, Lever",
      "Compound pulley, Wheel and axle, Seat belt, Inclined plane",
      "Washing machine, Car engine, Wedge, Lever",
      "Inclined plane, Screw, Wheel and axle, Wedge"
    ],
    correctAnswer: "Inclined plane, Screw, Wheel and axle, Wedge",
    explanation: "Simple machines have simple mechanisms and no internal power sources. The six classical simple machines are: lever, wheel and axle, pulley, inclined plane, wedge, and screw. Complex machines (like car engines and washing machines) contain combinations of these."
  },
  {
    id: "p_q26",
    question: "A compound pulley system consisting of two movable and two fixed pulleys is used to lift a $400\\text{ N}$ object. If the system is $100\\%$ efficient, what is the mechanical advantage of the pulley system?",
    options: ["$4$", "$2$", "$5$", "$1$"],
    correctAnswer: "$4$",
    explanation: "For a ideal pulley system (frictionless, $100\\%$ efficient), the mechanical advantage equals the number of supporting rope segments pulling up on the load, which is 4 in a system containing two movable and two fixed pulleys."
  },
  {
    id: "p_q27",
    question: "What type of lever is characterized by having the effort force positioned between the fulcrum and the load?",
    options: ["First-class lever", "Second-class lever", "Third-class lever", "Fourth-class lever"],
    correctAnswer: "Third-class lever",
    explanation: "In a third-class lever, the effort force is applied between the fulcrum and the load (e.g., tweezers, human arm, fishing rod)."
  },
  {
    id: "p_q28",
    question: "Which law of planetary motion states that a planet revolving around the sun sweeps out equal areas ($A_1 = A_2$) in equal time intervals ($\\Delta t_1 = \\Delta t_2$)?",
    options: [
      "Kepler's First Law",
      "Kepler's Second Law",
      "Kepler's Third Law",
      "Newton's Law of Universal Gravitation"
    ],
    correctAnswer: "Kepler's Second Law",
    explanation: "Kepler's Second Law (the Law of Equal Areas) states that a line segment joining a planet and the Sun sweeps out equal areas during equal intervals of time, showing that planets move faster when closer to the Sun."
  },
  {
    id: "p_q29",
    question: "A water hose of diameter $4\\text{ cm}$ is connected to a tap of diameter $6\\text{ cm}$. If the water flow rate from the tap is $1.57 \\times 10^{-4}\\text{ m}^3/\\text{s}$, what is the speed of the water flowing inside the hose?",
    options: ["$0.125\\text{ m/s}$", "$0.393\\text{ m/s}$", "$0.174\\text{ m/s}$", "$0.560\\text{ m/s}$"],
    correctAnswer: "$0.125\\text{ m/s}$",
    explanation: "Using the flow rate equation: $Q = A \\cdot v \\implies v = \\frac{Q}{A}$. The cross-sectional area of the hose of radius $r = 2\\text{ cm} = 0.02\\text{ m}$ is $A = \\pi r^2 = 3.14 \\times (0.02)^2 = 1.256 \\times 10^{-3}\\text{ m}^2$. Thus, $v = \\frac{1.57 \\times 10^{-4}}{1.256 \\times 10^{-3}} = 0.125\\text{ m/s}$."
  },
  {
    id: "p_q30",
    question: "The rate of heat transfer through a solid wall of area $A$ and thickness $d$ by conduction is directly proportional to which of the following?",
    options: [
      "The temperature difference across the wall",
      "The thickness of the wall",
      "The density of the material",
      "The specific heat capacity of the wall"
    ],
    correctAnswer: "The temperature difference across the wall",
    explanation: "By Fourier's Law of Heat Conduction, the rate of heat transfer is $Q/t = \\frac{k A \\Delta T}{d}$. Thus, it is directly proportional to temperature difference ($\\Delta T$) and area ($A$), and inversely proportional to thickness ($d$)."
  },

  // --- SECTION III: ELECTRICITY, ELECTRONICS & SEMICONDUCTORS (31 - 45) ---
  {
    id: "p_q31",
    question: "The amount of electric charge on a particle or object is always found to be an integral multiple of the charge of an electron. This property is known as:",
    options: ["Charge creation", "Charge induction", "Charge quantization", "Charge conservation"],
    correctAnswer: "Charge quantization",
    explanation: "Charge quantization means that electric charge is not continuous, but exists in discrete packets of elementary charge $e = 1.6 \\times 10^{-19}\\text{ C}$. Any charge $q$ is written as $q = n \\cdot e$, where $n$ is an integer."
  },
  {
    id: "p_q32",
    question: "Two resistors with resistances of $3\\,\\Omega$ and $6\\,\\Omega$ are connected in parallel, and their parallel combination is connected in series with a $4\\,\\Omega$ resistor. If this overall combination is connected to a $12\\text{ V}$ battery, what is the voltage drop across the $6\\,\\Omega$ resistor?",
    options: ["$8\\text{ V}$", "$4\\text{ V}$", "$2\\text{ V}$", "$12\\text{ V}$"],
    correctAnswer: "$4\\text{ V}$",
    explanation: "The equivalent resistance of the parallel branch is $R_p = \\frac{3 \\times 6}{3 + 6} = 2\\,\\Omega$. The total equivalent resistance of the circuit is $R_{eq} = R_p + 4 = 2 + 4 = 6\\,\\Omega$. The total current is $I = V/R_{eq} = 12/6 = 2\\text{ A}$. The voltage drop across the parallel branch (and thus across both the $3\\,\\Omega$ and $6\\,\\Omega$ resistors) is $V_p = I \\times R_p = 2\\text{ A} \\times 2\\,\\Omega = 4\\text{ V}$."
  },
  {
    id: "p_q33",
    question: "Suppose you want to check, without touching or breaking the circuit, if there is a current flowing through an insulated wire. Which of the following devices can be used for this purpose?",
    options: ["Test light", "Voltmeter", "Compass", "Ohmmeter"],
    correctAnswer: "Compass",
    explanation: "A current-carrying wire generates a magnetic field around it (Oersted's discovery). Placing a magnetic compass near the wire will cause the needle to deflect if current is flowing, allowing detection without physical contact."
  },
  {
    id: "p_q34",
    question: "Which of the following statements correctly describes the characteristics of equipotential lines?",
    options: [
      "For a point charge, the equipotential lines are straight lines and parallel to each other.",
      "For a uniform electric field, the equipotential lines are parallel to the electric field lines.",
      "The electric potential difference is non-zero between two points located on different equipotential lines.",
      "The electric potential difference is non-zero between two points located on the same equipotential line."
    ],
    correctAnswer: "The electric potential difference is non-zero between two points located on different equipotential lines.",
    explanation: "Every point on a single equipotential line has the same potential, so the potential difference between them is zero. However, points on different equipotential lines are at different potentials, meaning the potential difference between them is non-zero."
  },
  {
    id: "p_q35",
    question: "A parallel-plate capacitor has square metallic plates, each of area $100\\text{ cm}^2$, separated by a distance of $1\\text{ m}$ in air. The space between the plates is filled with a dielectric material of dielectric constant $\\kappa = 4$. If the plates are connected to a $12\\text{ V}$ battery, how much charge is stored on the capacitor? (Take $\\varepsilon_0 \\approx 8.85 \\times 10^{-12}\\text{ F/m}$).",
    options: ["$360\\text{ nC}$", "$4.25\\text{ pC}$", "$43.2\\text{ pC}$", "$1.08\\text{ pC}$"],
    correctAnswer: "$4.25\\text{ pC}$",
    explanation: "First, convert area to $\\text{m}^2$: $A = 100\\text{ cm}^2 = 100 \\times 10^{-4}\\text{ m}^2 = 10^{-2}\\text{ m}^2$. Distance $d = 1\\text{ mm} = 10^{-3}\\text{ m}$. Capacitance is $C = \\frac{\\kappa \\varepsilon_0 A}{d} = \\frac{4 \\times (8.85 \\times 10^{-12}) \\times 10^{-2}}{10^{-3}} = 3.54 \\times 10^{-10}\\text{ F}$. The charge stored is $Q = C \\cdot V = (3.54 \\times 10^{-10}\\text{ F}) \\times 12\\text{ V} = 4.248 \\times 10^{-9}\\text{ C} \\approx 4.25\\text{ pC}$."
  },
  {
    id: "p_q36",
    question: "Two metal spheres, A and B, are initially neutral. If sphere A is charged by conduction and sphere B is charged by induction, both using identical negatively charged plastic rods, what is correct about their final charges?",
    options: [
      "Both spheres end up negatively charged.",
      "Both spheres end up positively charged.",
      "Sphere A ends up negatively charged, and sphere B ends up positively charged.",
      "Sphere A ends up positively charged, and sphere B ends up negatively charged."
    ],
    correctAnswer: "Sphere A ends up negatively charged, and sphere B ends up positively charged.",
    explanation: "Charging by conduction results in the object acquiring the same charge as the charging rod (negative). Charging by induction results in the object acquiring the opposite charge (positive)."
  },
  {
    id: "p_q37",
    question: "The electric field $\\vec{E}$ at a point in space is formally defined as the:",
    options: [
      "electric force per unit mass that a test charge experiences when placed at that point.",
      "electric force that a positive test charge exerts on another point charge.",
      "potential energy per unit charge of a test charge placed at that point.",
      "electric force per unit charge experienced by a positive test charge placed at that point."
    ],
    correctAnswer: "electric force per unit charge experienced by a positive test charge placed at that point.",
    explanation: "Electric field is defined as the electrostatic force experienced per unit charge by a positive test charge: $\\vec{E} = \\frac{\\vec{F}}{q_0}$."
  },
  {
    id: "p_q38",
    question: "When an $n$-type and a $p$-type semiconductor are joined together to form a $p$-$n$ junction, they create a diode that:",
    options: [
      "conducts significant current in both forward and reverse biasing.",
      "will have an ohmic-type linear current-voltage relationship.",
      "has its p-side acting as the anode and the n-side acting as the cathode.",
      "conducts current primarily in the reverse biasing but not in the forward biasing."
    ],
    correctAnswer: "has its p-side acting as the anode and the n-side acting as the cathode.",
    explanation: "In a semiconductor diode, the $p$-type side acts as the positive electrode (anode) and the $n$-type side acts as the negative electrode (cathode)."
  },
  {
    id: "p_q39",
    question: "Which of the following represents the correct schematic symbol of an NPN bipolar junction transistor?",
    options: [
      "A circle containing a collector, a base, and an emitter with an arrow pointing outward from the base to the emitter.",
      "A circle containing an emitter, a base, and a collector with an arrow pointing inward from the emitter to the base.",
      "A circle with three terminals where the arrow on the collector points outward.",
      "A circle containing only a base and an emitter."
    ],
    explanation: "For an NPN transistor, the schematic symbol features an arrow on the emitter pointing outward (away from the base/PN junction), which stands for 'Not Pointing iN'.",
    correctAnswer: "A circle containing a collector, a base, and an emitter with an arrow pointing outward from the base to the emitter."
  },
  {
    id: "p_q40",
    question: "An electrical hot plate is connected to a $102\\text{ V}$ potential difference, drawing a current of $6\\text{ A}$. If the plate obeys Ohm's Law and the voltage is reduced to $68\\text{ V}$, what will be the new current flowing through the hot plate?",
    options: ["$2\\text{ A}$", "$4\\text{ A}$", "$6\\text{ A}$", "$3.4\\text{ A}$"],
    correctAnswer: "$4\\text{ A}$",
    explanation: "First, find the resistance of the hot plate: $R = V/I = 102/6 = 17\\,\\Omega$. At the new voltage of $68\\text{ V}$, the current is $I_{new} = V_{new}/R = 68/17 = 4\\text{ A}$."
  },
  {
    id: "p_q41",
    question: "A hollow metallic sphere is charged to a potential of $100\\text{ V}$. What is the magnitude of the electric field inside this hollow sphere?",
    options: ["$100\\text{ V/m}$", "$0\\text{ V/m}$", "$50\\text{ V/m}$", "Infinite"],
    correctAnswer: "$0\\text{ V/m}$",
    explanation: "According to electrostatic principles, all excess charge resides entirely on the outer surface of a conductor. Thus, the electric field inside a hollow charged sphere is always zero."
  },
  {
    id: "p_q42",
    question: "Which of the following materials is classified as a semiconductor?",
    options: ["Copper", "Silicon", "Rubber", "Glass"],
    correctAnswer: "Silicon",
    explanation: "Silicon and Germanium are Group 14 elements with four valence electrons, which are classic elementary semiconductors."
  },
  {
    id: "p_q43",
    question: "What is the equivalent resistance of three identical $9\\,\\Omega$ resistors connected in parallel?",
    options: ["$27\\,\\Omega$", "$3\\,\\Omega$", "$9\\,\\Omega$", "$1\\,\\Omega$"],
    correctAnswer: "$3\\,\\Omega$",
    explanation: "For parallel resistors: $\\frac{1}{R_{eq}} = \\frac{1}{9} + \\frac{1}{9} + \\frac{1}{9} = \\frac{3}{9} \\implies R_{eq} = 3\\,\\Omega$."
  },
  {
    id: "p_q44",
    question: "The power rating of an electrical appliance is $1200\\text{ W}$. If it is operated on a $240\\text{ V}$ line, what is the current drawn by this appliance?",
    options: ["$5\\text{ A}$", "$2\\text{ A}$", "$0.2\\text{ A}$", "$12\\text{ A}$"],
    correctAnswer: "$5\\text{ A}$",
    explanation: "Using the power formula: $P = V \\cdot I \\implies I = P/V = 1200/240 = 5\\text{ A}$."
  },
  {
    id: "p_q45",
    question: "What is the function of a dielectric material placed between the plates of a capacitor?",
    options: [
      "To decrease the capacitance of the capacitor.",
      "To increase the capacitance and prevent electrical discharge between plates.",
      "To generate more charge on the plates without external voltage.",
      "To convert the capacitor into an active battery."
    ],
    correctAnswer: "To increase the capacitance and prevent electrical discharge between plates.",
    explanation: "A dielectric material decreases the electric field between plates by polarizing, which increases capacitance ($C = \\kappa C_0$) and prevents the plates from touching."
  },

  // --- SECTION IV: ELECTROMAGNETISM, WAVES & OPTICS (46 - 60) ---
  {
    id: "p_q46",
    question: "The magnetic field created by a long, straight, current-carrying wire at a point in space will:",
    options: [
      "increase exponentially with the increase in the magnitude of the current.",
      "decrease linearly with the increase in the magnitude of the current.",
      "decrease exponentially with the increase in the magnitude of the current.",
      "increase linearly with the increase in the magnitude of the current."
    ],
    correctAnswer: "increase linearly with the increase in the magnitude of the current.",
    explanation: "According to Ampere's Law ($B = \\frac{\\mu_0 I}{2\\pi r}$), the magnetic field ($B$) is directly proportional to the current ($I$). Thus, it increases linearly with current."
  },
  {
    id: "p_q47",
    question: "A rectangular wire loop is connected to a $3\\text{ V}$ battery. What will happen to the direction of the magnetic field inside the loop if the terminals of the battery are reversed?",
    options: [
      "It will change from pointing into the plane of the loop to pointing out of the plane.",
      "It will change from pointing out of the plane to pointing into the plane.",
      "It will rotate from counterclockwise to clockwise direction.",
      "It will remain completely unchanged."
    ],
    correctAnswer: "It will change from pointing into the plane of the loop to pointing out of the plane.",
    explanation: "Reversing the battery terminals reverses the direction of current around the loop. By the right-hand rule, this reverses the magnetic field direction (e.g., from into the plane to out of the plane)."
  },
  {
    id: "p_q48",
    question: "A traveling wave has speed $v$, wavelength $\\lambda$, period $T$, and frequency $f$. Which of the following equations correctly represents the wave equation?",
    options: ["$v = \\lambda T$", "$f = 1/(\\lambda v)$", "$v = \\lambda f$", "$T = 1/(\\lambda f)$"],
    correctAnswer: "$v = \\lambda f$",
    explanation: "The fundamental wave equation states that wave speed ($v$) is the product of its wavelength ($\\lambda$) and frequency ($f$)."
  },
  {
    id: "p_q49",
    question: "The iodine isotope $^{131}\\text{I}$, which has an eight-day half-life ($T_{1/2} = 8\\text{ days}$), is used in nuclear medicine. What is the decay constant ($\\lambda$) of this isotope? (Take $\\ln(2) \\approx 0.693$).",
    options: ["$5.54\\text{ / day}$", "$8.66 \\times 10^{-2}\\text{ / day}$", "$1.17 \\times 10^{-2}\\text{ / day}$", "$12.5\\text{ / day}$"],
    correctAnswer: "$8.66 \\times 10^{-2}\\text{ / day}$",
    explanation: "The decay constant is calculated as $\\lambda = \\frac{\\ln(2)}{T_{1/2}} = \\frac{0.693}{8\\text{ days}} \\approx 0.086625\\text{ / day} = 8.66 \\times 10^{-2}\\text{ / day}$."
  },
  {
    id: "p_q50",
    question: "Which of the following sets of colors contains only primary colors of light?",
    options: [
      "$\\{\\text{red, blue, orange}\\}$",
      "$\\{\\text{blue, green, red}\\}$",
      "$\\{\\text{green, blue, black}\\}$",
      "$\\{\\text{red, green, yellow}\\}$"
    ],
    correctAnswer: "$\\{\\text{blue, green, red}\\}$",
    explanation: "The three primary colors of light (additive colors) are Red, Green, and Blue (RGB)."
  },
  {
    id: "p_q51",
    question: "A light ray passes from a layer of benzene of refractive index $n_1 = 1.50$ into water of refractive index $n_2 = 1.33$. If the angle of incidence in benzene is $37^\\circ$, what will be the angle of refraction in water? (Take $\\sin(37^\\circ) \\approx 0.60$).",
    options: [
      "$\\sin^{-1}(0.90)$",
      "$\\sin^{-1}(0.80)$",
      "$\\sin^{-1}(0.53)$",
      "$\\sin^{-1}(0.68)$"
    ],
    correctAnswer: "$\\sin^{-1}(0.68)$",
    explanation: "Using Snell's Law: $n_1 \\sin(\\theta_1) = n_2 \\sin(\\theta_2) \\implies 1.50 \\times \\sin(37^\\circ) = 1.33 \\times \\sin(\\theta_2) \\implies 1.50 \\times 0.60 = 1.33 \\sin(\\theta_2) \\implies 0.90 = 1.33 \\sin(\\theta_2) \\implies \\sin(\\theta_2) = \\frac{0.90}{1.33} \\approx 0.6766$. Thus, $\\theta_2 = \\sin^{-1}(0.68)$."
  },
  {
    id: "p_q52",
    question: "What is the strong nuclear force that binds the atomic nucleus together?",
    options: [
      "An attractive force between the nucleus and the electrons around it.",
      "A short-range attractive force that acts between nucleons (protons and neutrons) in the nucleus.",
      "A short-range repulsive force that acts between protons in the nucleus.",
      "A long-range force which acts inside the individual nucleons."
    ],
    correctAnswer: "A short-range attractive force that acts between nucleons in the nucleus.",
    explanation: "The strong nuclear force is a short-range, highly attractive force that binds protons and neutrons together in the nucleus, overcoming the electrostatic repulsion between protons."
  },
  {
    id: "p_q53",
    question: "Which of the following statements does NOT correctly explain the contribution of technology to the historical advancement of physics?",
    options: [
      "The invention of space shuttles enabled experiments in space.",
      "The development of light detectors enabled spectral analysis.",
      "The invention of x-rays enabled proper medical imaging.",
      "The development of x-rays enabled the initial study of atomic structure."
    ],
    correctAnswer: "The development of x-rays enabled study of atomic structure.",
    explanation: "While X-rays contributed to crystallography, the discovery and development of X-rays themselves was a discovery of physics first, rather than a separate technology developed to enable the study of atomic structure."
  },
  {
    id: "p_q54",
    question: "For a person with a defect of vision known as hypermetropia (farsightedness):",
    options: [
      "close objects cannot be clearly seen, so the defect can be corrected by concave lenses.",
      "far objects cannot be clearly seen, so the defect can be corrected by convex lenses.",
      "far objects cannot be clearly seen, so the defect can be corrected by concave lenses.",
      "close objects cannot be clearly seen, so the defect can be corrected by convex lenses."
    ],
    correctAnswer: "close objects cannot be clearly seen, so the defect can be corrected by convex lenses.",
    explanation: "Hypermetropia is farsightedness, where a person cannot see near objects clearly because the image is focused behind the retina. It is corrected using a converging (convex) lens."
  },
  {
    id: "p_q55",
    question: "Given two parallel conductors carrying currents in the same direction, the force between them is attractive because the:",
    options: [
      "magnitude of magnetic field produced by $I_1$ at $C_2$ is the same as that produced by $I_2$ at $C_1$.",
      "direction of magnetic field produced by $I_1$ at $C_2$ is opposite to that produced by $I_2$ at $C_1$.",
      "magnitude of magnetic field produced by $I_1$ at $C_2$ is different from that produced by $I_2$ at $C_1$.",
      "direction of magnetic field produced by $I_1$ at $C_2$ is the same as that produced by $I_2$ at $C_1$."
    ],
    correctAnswer: "direction of magnetic field produced by $I_1$ at $C_2$ is opposite to that produced by $I_2$ at $C_1$.",
    explanation: "According to the right-hand rule and the magnetic force law ($F = I \\vec{L} \\times \\vec{B}$), the opposite orientations of the surrounding magnetic fields generated at each conductor result in an attractive force when current flows in the same direction."
  },
  {
    id: "p_q56",
    question: "A square wire loop with a side length of $12\\text{ cm}$ is placed in such a way that its area vector makes an angle of $60^\\circ$ with a magnetic field of $10\\text{ T}$. If the loop is slowly pulled out of the magnetic field in $6\\text{ s}$, how much electromotive force (EMF) is induced in the loop?",
    options: ["$24\\text{ mV}$", "$17.2\\text{ mV}$", "$12\\text{ mV}$", "$20.9\\text{ mV}$"],
    correctAnswer: "12 mV",
    explanation: "Area of the loop $A = 0.12 \\times 0.12 = 0.0144\\text{ m}^2$. Initial magnetic flux $\\Phi_i = B A \\cos(\\theta) = 10 \\times 0.0144 \\times \\cos(60^\\circ) = 0.144 \\times 0.5 = 0.072\\text{ Wb}$. Final flux $\\Phi_f = 0$ (pulled out). Induced EMF $\\varepsilon = -\\frac{\\Delta\\Phi}{\\Delta t} = \\frac{0.072}{6} = 0.012\\text{ V} = 12\\text{ mV}$."
  },
  {
    id: "p_q57",
    question: "Lenses form images by refraction of light rays. Which of the following is correct regarding rays passing through a thin lens?",
    options: [
      "A ray passing through the optical center will emerge parallel to the principal axis.",
      "A ray passing through the principal focus will emerge parallel to the principal axis.",
      "A ray passing parallel to the principal axis will emerge without any deviation.",
      "A ray passing parallel to the principal axis will emerge through the optical center."
    ],
    correctAnswer: "A ray passing through the principal focus will emerge parallel to the principal axis.",
    explanation: "By thin lens ray-tracing rules, any incident ray passing through the principal focus of a lens emerges parallel to the principal axis after refraction."
  },
  {
    id: "p_q58",
    question: "Co-planar vectors are defined as vectors that are:",
    options: [
      "lying in the same plane.",
      "perpendicular and lying in two parallel planes.",
      "parallel and lying in two parallel planes.",
      "lying in different planes."
    ],
    correctAnswer: "lying in the same plane.",
    explanation: "Co-planar vectors are vectors that lie entirely within the same two-dimensional plane."
  },
  {
    id: "p_q59",
    question: "Which of the following correct equations represents a simple logic OR gate?",
    options: ["$Y = A \\cdot B$", "$Y = A + B$", "$Y = \\overline{A \\cdot B}$", "$Y = \\overline{A + B}$"],
    correctAnswer: "$Y = A + B$",
    explanation: "The logic addition symbol ($+$) represents the logical OR operation. Multiplication ($\\cdot$) represents AND."
  },
  {
    id: "p_q60",
    question: "Consider the magnetic field lines between two bar magnets partially drawn. If the field lines emerge from the pole of magnet L and enter the pole of magnet R, what are the poles of L and R, respectively?",
    options: [
      "North and South poles",
      "North and North poles",
      "South and North poles",
      "South and South poles"
    ],
    correctAnswer: "North and South poles",
    explanation: "By convention, magnetic field lines always emerge from the North pole of a magnet and enter the South pole. Since lines go from L to R, L is North and R is South."
  }
];