// src/data/subjects/chemistry.js

export const chemistryQuestions = [
  // --- SECTION I: ATOMIC STRUCTURE & BONDING (1 - 15) ---
  {
    id: "c_q1",
    question: "Which of the following terms describes the exact number of atoms of different elements present in a single molecule of a compound?",
    options: ["Molecular mass", "Empirical formula", "Formula mass", "Molecular formula"],
    correctAnswer: "Molecular formula",
    explanation: "The molecular formula shows the actual, exact number of atoms of each element present in a molecule. The empirical formula, by contrast, shows only the simplest whole-number ratio of those atoms."
  },
  {
    id: "c_q2",
    question: "An unknown element has the ground-state electronic configuration: $1s^2 2s^2 2p^6 3s^2 3p^3$. To which period and group of the periodic table does this element belong, respectively?",
    options: ["Period 3 and Group VA (15)", "Period 5 and Group IIIA (13)", "Period 3 and Group IIIA (13)", "Period 4 and Group IIA (2)"],
    correctAnswer: "Period 3 and Group VA (15)",
    explanation: "The highest principal quantum number is $n=3$, indicating it belongs to Period 3. The valence shell contains $2s^2$ and $3p^3$ electrons, summing to $5$ valence electrons, which corresponds to Group VA (Group 15)."
  },
  {
    id: "c_q3",
    question: "Phosphorus pentafluoride, $\\text{PF}_5$, is a well-known exception to the octet rule. Why is $\\text{PF}_5$ considered to be exceptional?",
    options: [
      "The central phosphorus atom has more than eight valence electrons in its outer shell.",
      "The fluorine atoms attached to phosphorus have more than eight valence electrons.",
      "The central phosphorus atom has less than eight valence electrons in its outer shell.",
      "The central phosphorus atom lacks valence electrons entirely."
    ],
    correctAnswer: "The central phosphorus atom has more than eight valence electrons in its outer shell.",
    explanation: "Phosphorus in $\\text{PF}_5$ forms 5 covalent bonds, placing 10 valence electrons around the central atom. This is known as an expanded octet, made possible by accessing empty $3d$ orbitals."
  },
  {
    id: "c_q4",
    question: "What is the amount of energy emitted when an electron moves from the $n = 4$ to $n = 2$ energy level in a hydrogen atom? (Take $R_H = 2.18 \\times 10^{-18}$ J).",
    options: ["$-4.09 \\times 10^{-19}$ J", "$-4.0 \\times 10^{-15}$ J", "$4.09 \\times 10^{-19}$ J", "$6.54 \\times 10^{-18}$ J"],
    correctAnswer: "$4.09 \\times 10^{-19}$ J",
    explanation: "Using Bohr's formula for energy change: $\\Delta E = R_H \\left(\\frac{1}{n_i^2} - \\frac{1}{n_f^2}\\right) = 2.18 \\times 10^{-18} \\left(\\frac{1}{16} - \\frac{1}{4}\\right) = 2.18 \\times 10^{-18} \\left(-\\frac{3}{16}\\right) = -4.09 \\times 10^{-19}$ J. The energy emitted (as a positive magnitude) is $4.09 \\times 10^{-19}$ J."
  },
  {
    id: "c_q5",
    question: "Chlorine has two naturally occurring isotopes. In a given sample of chlorine, $25\\%$ of the atoms are $\\text{Cl}-37$ and $75\\%$ of the atoms are $\\text{Cl}-35$. What is the average atomic mass of chlorine?",
    options: ["$35.5$", "$35.75$", "$36.0$", "$36.25$"],
    correctAnswer: "$35.5$",
    explanation: "The average atomic mass is the weighted average of the isotopes: $\\text{Average Mass} = (0.25 \\times 37) + (0.75 \\times 35) = 9.25 + 26.25 = 35.5$ amu."
  },
  {
    id: "c_q6",
    question: "Which of the following compounds is an exception to the octet rule due to an incomplete octet (less than eight valence electrons on the central atom)?",
    options: ["$\\text{H}_2\\text{O}$", "$\\text{BF}_3$", "$\\text{NH}_3$", "$\\text{SF}_6$"],
    correctAnswer: "$\\text{BF}_3$",
    explanation: "Boron has 3 valence electrons and forms 3 covalent bonds in $\\text{BF}_3$, leaving only 6 valence electrons on the central boron atom, representing an incomplete octet."
  },
  {
    id: "c_q7",
    question: "Which of the following sets of quantum numbers $(n, l, m_l, m_s)$ is mathematically allowed for an electron in an atom?",
    options: [
      "$(2, 2, 1, +1/2)$",
      "$(3, 1, -2, -1/2)$",
      "$(4, 2, -1, +1/2)$",
      "$(1, 0, 1, -1/2)$"
    ],
    correctAnswer: "$(4, 2, -1, +1/2)$",
    explanation: "For $n=4$, $l$ can range from $0$ to $3$. Since $l=2$ is allowed, $m_l$ can range from $-l$ to $+l$ ($-2$ to $+2$), making $m_l = -1$ valid. The spin $m_s = +1/2$ is also valid."
  },
  {
    id: "c_q8",
    question: "Which of the following molecules has a linear molecular geometry according to the VSEPR theory?",
    options: ["$\\text{SO}_2$", "$\\text{CO}_2$", "$\\text{H}_2\\text{O}$", "$\\text{OF}_2$"],
    correctAnswer: "$\\text{CO}_2$",
    explanation: "$\\text{CO}_2$ has two double bonds and no lone pairs on the central carbon atom ($AB_2$ type), resulting in a linear geometry with a $180^\\circ$ bond angle. $\\text{H}_2\\text{O}$ and $\\text{SO}_2$ are bent."
  },
  {
    id: "c_q9",
    question: "What is the hybridization of the carbon atom in an ethyne (acetylene, $\\text{C}_2\\text{H}_2$) molecule?",
    options: ["$sp$", "$sp^2$", "$sp^3$", "$sp^3d$"],
    correctAnswer: "$sp$",
    explanation: "Each carbon in ethyne forms one triple bond and one single bond, meaning it has two charge centers. This corresponds to $sp$ hybridization, resulting in a linear molecular shape."
  },
  {
    id: "c_q10",
    question: "What type of intermolecular force is primarily responsible for the unusually high boiling point of water compared to other Group 16 hydrides?",
    options: ["London dispersion forces", "Dipole-dipole forces", "Hydrogen bonding", "Ion-dipole forces"],
    correctAnswer: "Hydrogen bonding",
    explanation: "Water molecules experience strong hydrogen bonding, which is a highly prominent, localized dipole-dipole attraction occurring between hydrogen and highly electronegative atoms (N, O, F)."
  },
  {
    id: "c_q11",
    question: "Which of the following elements has the highest first ionization energy?",
    options: ["Sodium ($\\text{Na}$)", "Chlorine ($\\text{Cl}$)", "Argon ($\\text{Ar}$)", "Silicon ($\\text{Si}$)"],
    correctAnswer: "Argon ($\\text{Ar}$)",
    explanation: "Ionization energy increases across a period. Argon has a stable, closed-shell octet electron configuration ($3s^23p^6$), making it extremely difficult to remove an electron."
  },
  {
    id: "c_q12",
    question: "Which bond is the most polar among the following covalent bonds based on electronegativity differences?",
    options: ["$\\text{C}-\\text{H}$", "$\\text{N}-\\text{H}$", "$\\text{O}-\\text{H}$", "$\\text{F}-\\text{H}$"],
    correctAnswer: "$\\text{F}-\\text{H}$",
    explanation: "Fluorine is the most electronegative element on the periodic table ($4.0$), creating the largest electronegativity difference when bonded to hydrogen, making the $\\text{F}-\\text{H}$ bond highly polar."
  },
  {
    id: "c_q13",
    question: "What is the total number of sigma ($\\sigma$) and pi ($\\pi$) bonds present in a single molecule of propene ($\\text{CH}_3\\text{CH}=\\text{CH}_2$)?",
    options: [
      "8 $\\sigma$ bonds and 1 $\\pi$ bond",
      "7 $\\sigma$ bonds and 2 $\\pi$ bonds",
      "9 $\\sigma$ bonds and 1 $\\pi$ bond",
      "6 $\\sigma$ bonds and 3 $\\pi$ bonds"
    ],
    correctAnswer: "8 $\\sigma$ bonds and 1 $\\pi$ bond",
    explanation: "Propene has 6 $\\text{C}-\\text{H}$ single bonds ($\\sigma$), 1 $\\text{C}-\\text{C}$ single bond ($\\sigma$), and 1 $\\text{C}=\\text{C}$ double bond (comprising 1 $\\sigma$ and 1 $\\pi$). This sums to 8 $\\sigma$ bonds and 1 $\\pi$ bond."
  },
  {
    id: "c_q14",
    question: "Which of the following compounds exhibits ionic bonding?",
    options: ["$\\text{CO}_2$", "$\\text{NaCl}$", "$\\text{HCl}$", "$\\text{PCl}_3$"],
    correctAnswer: "$\\text{NaCl}$",
    explanation: "$\\text{NaCl}$ is composed of a highly electropositive metal (Sodium) and a highly electronegative non-metal (Chlorine), leading to complete electron transfer and the formation of an ionic lattice."
  },
  {
    id: "c_q15",
    question: "According to the molecular orbital theory, what is the bond order of a helium molecule ($\\text{He}_2$)?",
    options: ["$0$", "$1$", "$2$", "$0.5$"],
    correctAnswer: "$0$",
    explanation: "$\\text{He}_2$ has 4 electrons. Its configuration is $\\sigma_{1s}^2 \\sigma_{1s}^{*2}$. The bond order is $\\frac{\\text{bonding} - \\text{antibonding}}{2} = \\frac{2 - 2}{2} = 0$, meaning the molecule is unstable and does not exist naturally."
  },

  // --- SECTION II: GASES, LIQUIDS, & SOLUTIONS (16 - 30) ---
  {
    id: "c_q16",
    question: "At $0\\,^\\circ\\text{C}$ and $1.0\\text{ atm}$, the solubility of $\\text{O}_2$ gas in water is $48.4\\text{ mg/L}$. What is the molar solubility of $\\text{O}_2$ in a saturated water solution at a partial pressure of $0.20\\text{ atm}$?",
    options: ["$3.02 \\times 10^{-4}\\text{ M}$", "$9.68\\text{ M}$", "$4.10 \\times 10^{-3}\\text{ M}$", "$2.44\\text{ M}$"],
    correctAnswer: "$3.02 \\times 10^{-4}\\text{ M}$",
    explanation: "Using Henry's Law: $S = k_H \\times P$. First, calculate solubility at $0.20\\text{ atm}$: $S = 48.4\\text{ mg/L} \\times 0.20 = 9.68\\text{ mg/L}$. To find molar solubility: $\\text{Molar solubility} = \\frac{9.68 \\times 10^{-3}\\text{ g/L}}{32\\text{ g/mol}} = 3.02 \\times 10^{-4}\\text{ M}$."
  },
  {
    id: "c_q17",
    question: "You are supposed to test the conductivity of different substances using a conductivity apparatus. Which of the following aqueous solutions does NOT cause the bulb to glow when the switch is turned on?",
    options: ["Sodium hydroxide solution", "Copper sulphate solution", "Table salt solution", "Sugar solution"],
    correctAnswer: "Sugar solution",
    explanation: "Sugar (sucrose) is a molecular compound that dissolves as intact molecules rather than dissociating into ions. It is a non-electrolyte and does not conduct electricity."
  },
  {
    id: "c_q18",
    question: "What is the volume occupied by $2.0\\text{ moles}$ of an ideal gas at $27\\,^\\circ\\text{C}$ and $1.0\\text{ atm}$? (Take $R = 0.0821\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$).",
    options: ["$44.3\\text{ L}$", "$49.3\\text{ L}$", "$22.4\\text{ L}$", "$11.2\\text{ L}$"],
    correctAnswer: "$49.3\\text{ L}$",
    explanation: "Convert temperature to Kelvin: $T = 27 + 273.15 = 300\\text{ K}$. Using the ideal gas law: $V = \\frac{nRT}{P} = \\frac{2.0 \\times 0.0821 \\times 300}{1.0} = 49.26\\text{ L} \\approx 49.3\\text{ L}$."
  },
  {
    id: "c_q19",
    question: "Which of the following gases will effuse the fastest under the same conditions of temperature and pressure?",
    options: ["$\\text{He}$", "$\\text{CH}_4$", "$\\text{O}_2$", "$\\text{CO}_2$"],
    correctAnswer: "$\\text{He}$",
    explanation: "By Graham's Law of Effusion, the rate of effusion is inversely proportional to the square root of the gas's molar mass. Helium has the lowest molar mass ($4\\text{ g/mol}$) and will effuse the fastest."
  },
  {
    id: "c_q20",
    question: "What is the concentration of a solution prepared by dissolving $10.0\\text{ g}$ of sodium hydroxide ($\\text{NaOH}$) in enough water to make $250\\text{ mL}$ of solution? ($M_{\\text{NaOH}} = 40.0\\text{ g/mol}$).",
    options: ["$1.0\\text{ M}$", "$0.5\\text{ M}$", "$2.0\\text{ M}$", "$0.25\\text{ M}$"],
    correctAnswer: "$1.0\\text{ M}$",
    options: ["$1.0\\text{ M}$", "$0.5\\text{ M}$", "$2.0\\text{ M}$", "$0.25\\text{ M}$"],
    explanation: "Calculate the moles of $\\text{NaOH}$: $\\text{moles} = 10.0/40.0 = 0.25\\text{ mol}$. Volume of solution in liters is $0.250\\text{ L}$. Molarity is $\\text{moles}/\\text{liters} = 0.25/0.250 = 1.0\\text{ M}$."
  },
  {
    id: "c_q21",
    question: "Which factor primarily determines the vapor pressure of a pure liquid in a closed container?",
    options: ["The volume of the liquid", "The surface area of the container", "The temperature of the system", "The volume of the vapor space"],
    correctAnswer: "The temperature of the system",
    explanation: "The vapor pressure of a liquid is determined strictly by its temperature and the strength of its intermolecular forces. Volume and surface area do not affect equilibrium vapor pressure."
  },
  {
    id: "c_q22",
    question: "A gas cylinder contains a mixture of nitrogen and oxygen gases. If the partial pressure of nitrogen is $0.75\\text{ atm}$ and that of oxygen is $0.25\\text{ atm}$, what is the total pressure inside the cylinder?",
    options: ["$1.00\\text{ atm}$", "$0.50\\text{ atm}$", "$0.75\\text{ atm}$", "$2.00\\text{ atm}$"],
    correctAnswer: "$1.00\\text{ atm}$",
    explanation: "According to Dalton's Law of Partial Pressures, the total pressure of a gas mixture is the sum of the partial pressures of its individual component gases: $P_{total} = 0.75 + 0.25 = 1.00\\text{ atm}$."
  },
  {
    id: "c_q23",
    question: "What is the molality of a solution prepared by dissolving $15.0\\text{ g}$ of urea ($M = 60.0\\text{ g/mol}$) in $250\\text{ g}$ of water?",
    options: ["$1.0\\text{ m}$", "$0.5\\text{ m}$", "$0.25\\text{ m}$", "$2.0\\text{ m}$"],
    correctAnswer: "$1.0\\text{ m}$",
    explanation: "Moles of urea = $15.0 / 60.0 = 0.25\\text{ mol}$. Mass of solvent in kilograms is $0.250\\text{ kg}$. Molality is $\\text{moles of solute}/\\text{kg of solvent} = 0.25 / 0.250 = 1.0\\text{ m}$."
  },
  {
    id: "c_q24",
    question: "Which of the following colligative properties depends strictly on the total number of dissolved solute particles in a solution?",
    options: ["Boiling point elevation", "Vapor pressure lowering", "Osmotic pressure", "All of the above"],
    correctAnswer: "All of the above",
    explanation: "Colligative properties (vapor pressure lowering, boiling point elevation, freezing point depression, osmotic pressure) depend entirely on the concentration of solute particles, not on their identity."
  },
  {
    id: "c_q25",
    question: "What is the freezing point depression of an aqueous solution containing $1.0\\text{ mole}$ of non-volatile sucrose in $1.0\\text{ kg}$ of water? ($K_f = 1.86\\,^\\circ\\text{C/m}$).",
    options: ["$1.86\\,^\\circ\\text{C}$", "$3.72\\,^\\circ\\text{C}$", "$0.93\\,^\\circ\\text{C}$", "$1.00\\,^\\circ\\text{C}$"],
    correctAnswer: "$1.86\\,^\\circ\\text{C}$",
    explanation: "The freezing point depression formula is $\\Delta T_f = i \\cdot K_f \\cdot m$. For sucrose (non-electrolyte), $i = 1$. The molality $m = 1.0\\text{ m}$. Thus, $\\Delta T_f = 1 \\times 1.86 \\times 1.0 = 1.86\\,^\\circ\\text{C}$."
  },
  {
    id: "c_q26",
    question: "Which of the following solutions is classified as a colloid?",
    options: ["Salt water", "Sugar water", "Milk", "Sand in water"],
    correctAnswer: "Milk",
    explanation: "Milk is an emulsion (a type of colloid) containing fat droplets dispersed in water. Salt and sugar form true solutions, while sand in water is a suspension."
  },
  {
    id: "c_q27",
    question: "What happens to the solubility of most solid solutes in water as the temperature of the solvent is increased?",
    options: ["It decreases.", "It increases.", "It remains completely unchanged.", "It first increases, then decreases."],
    correctAnswer: "It increases.",
    explanation: "For the majority of solid solutes, dissolving is an endothermic process. Increasing the temperature provides energy to break the lattice, increasing solubility."
  },
  {
    id: "c_q28",
    question: "What happens to the solubility of a gas in water as the temperature of the system is increased?",
    options: ["It increases.", "It decreases.", "It remains unchanged.", "It is independent of temperature."],
    correctAnswer: "It decreases.",
    explanation: "Dissolving a gas in a liquid is almost always exothermic. Increasing the temperature adds kinetic energy, causing gas molecules to escape the solution, thereby decreasing solubility."
  },
  {
    id: "c_q29",
    question: "Which of the following compounds acts as a strong electrolyte when dissolved in water?",
    options: ["$\\text{CH}_3\\text{OH}$", "$\\text{HCl}$", "$\\text{C}_6\\text{H}_{12}\\text{O}_6$", "$\\text{H}_2\\text{O}$"],
    correctAnswer: "$\\text{HCl}$",
    explanation: "Hydrochloric acid ($\\text{HCl}$) is a strong acid that dissociates completely into hydronium and chloride ions in water, making it a strong electrolyte."
  },
  {
    id: "c_q30",
    question: "Which of the following states of matter is characterized by having neither a definite shape nor a definite volume, and is highly compressible?",
    options: ["Solid", "Liquid", "Gas", "Crystalline"],
    correctAnswer: "Gas",
    explanation: "Gas molecules are widely spaced with negligible intermolecular attractions. As a result, gases expand to fill any container, lacking both definite shape and volume."
  },

  // --- SECTION III: KINETICS & THERMODYNAMICS (31 - 45) ---
  {
    id: "c_q31",
    question: "Consider the chemical reaction: $\\text{AB}_2 + \\text{C} \\rightarrow \\text{AB}_2 + \\text{C}_2$. Which of the following successful collisions are effective in the formation of the products according to the collision theory?",
    options: [
      "The collision that results in the A and C atoms are directly facing each other.",
      "The collision that results in the C atoms are directly facing each other.",
      "The collision that results in the B and C atoms are directly facing each other.",
      "The collision that results in the A and B atoms are directly facing each other."
    ],
    correctAnswer: "The collision that results in the B and C atoms are directly facing each other.",
    explanation: "For a collision to be successful (effective), the reacting molecules must have sufficient activation energy and be oriented correctly so that the specific bonds can break and new bonds can form."
  },
  {
    id: "c_q32",
    question: "Which factor increases the rate of a chemical reaction by lowering the activation energy barrier?",
    options: ["Increasing reactant concentration", "Increasing temperature", "Adding a catalyst", "Increasing pressure"],
    correctAnswer: "Adding a catalyst",
    explanation: "A catalyst provides an alternative reaction pathway with a lower activation energy, allowing more reactant particles to possess the energy required to react."
  },
  {
    id: "c_q33",
    question: "A reaction has a rate law: $\\text{Rate} = k[A]^2[B]$. If the concentration of reactant A is doubled while B is kept constant, what will happen to the reaction rate?",
    options: ["It will double.", "It will triple.", "It will quadruple.", "It will remain the same."],
    correctAnswer: "It will quadruple.",
    explanation: "The reaction is second-order with respect to A. If $[A]$ is multiplied by 2, the rate increases by $2^2 = 4$ times (quadruples)."
  },
  {
    id: "c_q34",
    question: "Which of the following defines a state function in thermodynamics?",
    options: [
      "A property that depends on the path taken to reach a state.",
      "A property that is independent of the pathway and depends only on the current state.",
      "The heat exchanged at constant volume.",
      "The total mechanical work done on the system."
    ],
    correctAnswer: "A property that is independent of the pathway and depends only on the current state.",
    explanation: "State functions (like internal energy, enthalpy, and entropy) depend only on the initial and final states of the system, not on the path taken."
  },
  {
    id: "c_q35",
    question: "An exothermic chemical reaction is characterized by which of the following thermodynamic signs?",
    options: ["$\\Delta H > 0$", "$\\Delta H < 0$", "$\\Delta H = 0$", "$\\Delta S < 0$"],
    correctAnswer: "$\\Delta H < 0$",
    explanation: "In an exothermic reaction, heat is released into the surroundings. This means the enthalpy of the products is less than the enthalpy of the reactants, making $\\Delta H$ negative."
  },
  {
    id: "c_q36",
    question: "Which law of thermodynamics states that the entropy of a pure crystalline substance at absolute zero is exactly zero?",
    options: ["First Law", "Second Law", "Third Law", "Zeroth Law"],
    correctAnswer: "Third Law",
    explanation: "The Third Law of Thermodynamics establishes that the entropy of a perfect crystal at absolute zero ($0\\text{ K}$) is zero, as all molecular motion stops."
  },
  {
    id: "c_q37",
    question: "For a process to be spontaneous under constant temperature and pressure conditions, what must be the sign of the Gibbs free energy change ($\\Delta G$)?",
    options: ["Positive ($\\Delta G > 0$)", "Negative ($\\Delta G < 0$)", "Zero ($\\Delta G = 0$)", "Independent of enthalpy"],
    correctAnswer: "Negative ($\\Delta G < 0$)",
    explanation: "A process is spontaneous if the change in Gibbs free energy is negative ($\\Delta G < 0$). If $\\Delta G = 0$, the system is in a state of dynamic equilibrium."
  },
  {
    id: "c_q38",
    question: "What is the order of a reaction if its rate constant $k$ has the units $\\text{L}/(\\text{mol}\\cdot\\text{s})$?",
    options: ["Zero-order", "First-order", "Second-order", "Third-order"],
    correctAnswer: "Second-order",
    explanation: "The units of the rate constant are given by $M^{1-n}\\text{s}^{-1}$. For a second-order reaction ($n=2$), the units are $M^{-1}\\text{s}^{-1}$ or $\\text{L}/(\\text{mol}\\cdot\\text{s})$."
  },
  {
    id: "c_q39",
    question: "What is the term used to describe the minimum kinetic energy that colliding reactant molecules must possess in order to undergo a chemical reaction?",
    options: ["Thermal energy", "Activation energy", "Enthalpy", "Gibbs free energy"],
    correctAnswer: "Activation energy",
    explanation: "Activation energy ($E_a$) is the minimum energy barrier that must be overcome during a molecular collision to form an activated complex."
  },
  {
    id: "c_q40",
    question: "According to Hess's Law of constant heat summation:",
    options: [
      "The enthalpy change of a reaction depends on the steps taken.",
      "The total enthalpy change for a reaction is the same whether it occurs in one step or in several steps.",
      "Heat can be completely converted into mechanical work.",
      "Energy can be destroyed during complex reactions."
    ],
    correctAnswer: "The total enthalpy change for a reaction is the same whether it occurs in one step or in several steps.",
    explanation: "Hess's Law is a consequence of the conservation of energy and the fact that enthalpy is a state function."
  },
  {
    id: "c_q41",
    question: "A reaction has an activation energy of $50\\text{ kJ/mol}$ for the forward pathway and $70\\text{ kJ/mol}$ for the reverse pathway. What is the overall enthalpy change ($\\Delta H$) of the reaction?",
    options: ["$+20\\text{ kJ/mol}$", "$-20\\text{ kJ/mol}$", "$+120\\text{ kJ/mol}$", "$-120\\text{ kJ/mol}$"],
    correctAnswer: "$-20\\text{ kJ/mol}$",
    explanation: "The enthalpy change of a reaction is calculated as $\\Delta H = E_{a(\\text{forward})} - E_{a(\\text{reverse})} = 50 - 70 = -20\\text{ kJ/mol}$ (indicating an exothermic reaction)."
  },
  {
    id: "c_q42",
    question: "Which of the following processes leads to an increase in the entropy ($\\Delta S > 0$) of the system?",
    options: ["Condensation of steam", "Freezing of liquid water", "Dissolving table salt in water", "Deposition of carbon dioxide gas"],
    correctAnswer: "Dissolving table salt in water",
    explanation: "Dissolving a solid crystal into ions increases disorder and molecular motion, leading to a positive change in entropy."
  },
  {
    id: "c_q43",
    question: "What is the rate-determining step in a multi-step reaction mechanism?",
    options: ["The first step", "The last step", "The slowest step", "The fastest step"],
    correctAnswer: "The slowest step",
    explanation: "The rate-determining step in a multi-step chemical reaction is the slowest step, as the overall reaction rate cannot proceed faster than this step."
  },
  {
    id: "c_q44",
    question: "Which of the following represents the correct thermodynamic formula for calculating Gibbs Free Energy?",
    options: [
      "$\\Delta G = \\Delta H - T\\Delta S$",
      "$\\Delta G = \\Delta H + T\\Delta S$",
      "$\\Delta G = T\\Delta H - \\Delta S$",
      "$\\Delta G = \\Delta H - \\Delta S$"
    ],
    correctAnswer: "$\\Delta G = \\Delta H - T\\Delta S$",
    explanation: "The Gibbs-Helmholtz equation is $\\Delta G = \\Delta H - T\\Delta S$, where $T$ is the absolute temperature in Kelvin."
  },
  {
    id: "c_q45",
    question: "How does increasing the temperature of a system affect the rate of a chemical reaction?",
    options: [
      "It decreases the rate by increasing the activation energy.",
      "It increases the rate by increasing the average kinetic energy and the frequency of effective collisions.",
      "It has no effect on reaction rates.",
      "It stabilizes the activated complex, slowing down the reaction."
    ],
    correctAnswer: "It increases the rate by increasing the average kinetic energy and the frequency of effective collisions.",
    explanation: "Increasing temperature increases molecular speed, which increases both the collision frequency and the fraction of molecules with energy exceeding the activation energy."
  },

  // --- SECTION IV: CHEMICAL EQUILIBRIUM & ACIDS/BASES (46 - 60) ---
  {
    id: "c_q46",
    question: "Consider the equilibrium reaction of a weak acid, RCOOH: $\\text{RCOOH}(\\text{aq}) + \\text{H}_2\\text{O}(\\text{l}) \\rightleftharpoons \\text{RCOO}^-(\\text{aq}) + \\text{H}_3\\text{O}^+(\\text{aq})$. Which of the following is the CORRECT expression of the percent ionization of RCOOH?",
    options: [
      "$\\frac{[\\text{H}_3\\text{O}^+]_{\\text{equilibrium}}}{[\\text{RCOOH}]_{\\text{initial}}} \\times 100$",
      "$\\frac{[\\text{RCOOH}]_{\\text{initial}}}{[\\text{RCOOH}]_{\\text{equilibrium}}} \\times 100$",
      "$\\frac{[\\text{RCOO}^-]_{\\text{initial}}}{[\\text{RCOOH}]_{\\text{initial}}} \\times 100$",
      "$\\frac{[\\text{RCOOH}]_{\\text{equilibrium}}}{[\\text{RCOOH}]_{\\text{initial}}} \\times 100$"
    ],
    correctAnswer: "$\\frac{[\\text{H}_3\\text{O}^+]_{\\text{equilibrium}}}{[\\text{RCOOH}]_{\\text{initial}}} \\times 100$",
    explanation: "The percent ionization of a weak acid is the ratio of the concentration of ionized acid ($[\\text{H}_3\\text{O}^+]$ at equilibrium) to the initial concentration of the acid, multiplied by 100."
  },
  {
    id: "c_q47",
    question: "What is the concentration of hydrogen ions in a solution of $0.1\\text{ M}$ nicotinic acid, $\\text{HC}_6\\text{H}_4\\text{NO}_2$, at $25\\,^\\circ\\text{C}$? (Take $K_a = 1.4 \\times 10^{-5}$).",
    options: ["$1.2 \\times 10^{-3}\\text{ M}$", "$1.2 \\times 10^{-5}\\text{ M}$", "$1.4 \\times 10^{-5}\\text{ M}$", "$1.4 \\times 10^{-6}\\text{ M}$"],
    correctAnswer: "$1.2 \\times 10^{-3}\\text{ M}$",
    explanation: "Using the weak acid approximation: $[\\text{H}^+] = \\sqrt{K_a \\times C_a} = \\sqrt{(1.4 \\times 10^{-5}) \\times 0.1} = \\sqrt{1.4 \\times 10^{-6}} = 1.18 \\times 10^{-3}\\text{ M} \\approx 1.2 \\times 10^{-3}\\text{ M}$."
  },
  {
    id: "c_q48",
    question: "Which of the following oxides is classified chemically as an acidic oxide, reacting with bases to form a salt and water?",
    options: ["$\\text{CaO}$", "$\\text{CO}_2$", "$\\text{MgO}$", "$\\text{Na}_2\\text{O}$"],
    correctAnswer: "$\\text{CO}_2$",
    explanation: "Non-metal oxides like $\\text{CO}_2$ are acidic oxides. They react with water to form acids, and with bases to form salts and water. Metal oxides like $\\text{CaO}$ and $\\text{Na}_2\\text{O}$ are basic oxides."
  },
  {
    id: "c_q49",
    question: "Which of the following statements does NOT explain the chemical properties of acidic oxides? Acidic oxides react with:",
    options: [
      "acids to form salt and water.",
      "basic oxides to form salts.",
      "water to form acids.",
      "base to form salt and water."
    ],
    correctAnswer: "acids to form salt and water.",
    explanation: "Acidic oxides do not react with acids. They react with bases (to form salt and water) and with basic oxides (to form salts)."
  },
  {
    id: "c_q50",
    question: "What is the $\\text{pH}$ of a solution that has a hydrogen ion concentration $[\\text{H}^+] = 1.0 \\times 10^{-4}\\text{ M}$?",
    options: ["$4.0$", "$10.0$", "$7.0$", "$3.0$"],
    correctAnswer: "$4.0$",
    explanation: "The $\\text{pH}$ is calculated as the negative logarithm of the hydrogen ion concentration: $\\text{pH} = -\\log[\\text{H}^+] = -\\log(1.0 \\times 10^{-4}) = 4.0$."
  },
  {
    id: "c_q51",
    question: "According to the Brønsted-Lowry definition, a base is classified as:",
    options: ["A proton ($H^+$) donor", "A proton ($H^+$) acceptor", "An electron pair donor", "An electron pair acceptor"],
    correctAnswer: "A proton ($H^+$) acceptor",
    explanation: "In the Brønsted-Lowry theory, an acid is a proton donor and a base is a proton acceptor. Lewis bases are electron pair donors."
  },
  {
    id: "c_q52",
    question: "Which of the following represents a conjugate acid-base pair in the reaction: $\\text{NH}_3(\\text{aq}) + \\text{H}_2\\text{O}(\\text{l}) \\rightleftharpoons \\text{NH}_4^+(\\text{aq}) + \\text{OH}^-(\\text{aq})$?",
    options: [
      "$\\text{NH}_3$ and $\\text{H}_2\\text{O}$",
      "$\\text{NH}_3$ and $\\text{NH}_4^+$",
      "$\\text{NH}_4^+$ and $\\text{OH}^-$",
      "$\\text{H}_2\\text{O}$ and $\\text{NH}_4^+$"
    ],
    correctAnswer: "$\\text{NH}_3$ and $\\text{NH}_4^+$",
    explanation: "A conjugate acid-base pair consists of two species that differ by a single proton ($H^+$). $\\text{NH}_4^+$ is the conjugate acid of the base $\\text{NH}_3$."
  },
  {
    id: "c_q53",
    question: "What happens to the position of equilibrium for the exothermic reaction $2\\text{SO}_2(\\text{g}) + \\text{O}_2(\\text{g}) \\rightleftharpoons 2\\text{SO}_3(\\text{g})$ if the temperature of the system is increased?",
    options: [
      "It shifts to the right, favoring product formation.",
      "It shifts to the left, favoring reactant formation.",
      "It remains completely unchanged.",
      "The value of the equilibrium constant increases."
    ],
    correctAnswer: "It shifts to the left, favoring reactant formation.",
    explanation: "According to Le Chatelier's Principle, increasing the temperature of an exothermic reaction shifts the equilibrium to the left (the endothermic direction) to absorb the added heat."
  },
  {
    id: "c_q54",
    question: "What is the mathematical relation between the equilibrium constants $K_p$ and $K_c$ for a gas-phase reaction?",
    options: [
      "$K_p = K_c(RT)^{\\Delta n}$",
      "$K_p = K_c / (RT)^{\\Delta n}$",
      "$K_p = K_c + \\Delta n RT$",
      "$K_p = K_c$"
    ],
    correctAnswer: "$K_p = K_c(RT)^{\\Delta n}$",
    explanation: "The relation is $K_p = K_c(RT)^{\\Delta n}$, where $\\Delta n$ is the change in the number of moles of gaseous products and reactants."
  },
  {
    id: "c_q55",
    question: "Which of the following mixtures forms a buffer solution that resists changes in $\\text{pH}$ upon the addition of small amounts of acid or base?",
    options: [
      "$\\text{HCl}$ and $\\text{NaCl}$",
      "$\\text{CH}_3\\text{COOH}$ and $\\text{CH}_3\\text{COONa}$",
      "$\\text{NaOH}$ and $\\text{NaCl}$",
      "$\\text{HNO}_3$ and $\\text{KNO}_3$"
    ],
    correctAnswer: "$\\text{CH}_3\\text{COOH}$ and $\\text{CH}_3\\text{COONa}$",
    explanation: "An acidic buffer consists of a weak acid ($\\text{CH}_3\\text{COOH}$) and its conjugate base salt ($\\text{CH}_3\\text{COONa}$). Strong acids and bases do not form buffers."
  },
  {
    id: "c_q56",
    question: "At $25\\,^\\circ\\text{C}$, the ion product constant of water ($K_w$) is exactly:",
    options: ["$1.0 \\times 10^{-7}$", "$1.0 \\times 10^{-14}$", "$1.0 \\times 10^{-1}$", "$7.0$"],
    correctAnswer: "$1.0 \\times 10^{-14}$",
    explanation: "The autoionization constant of water at room temperature ($25\\,^\\circ\\text{C}$) is $K_w = [\\text{H}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}$."
  },
  {
    id: "c_q57",
    question: "What is the concentration of hydroxide ions in a solution with a $\\text{pH} = 9.0$ at $25\\,^\\circ\\text{C}$?",
    options: ["$1.0 \\times 10^{-9}\\text{ M}$", "$1.0 \\times 10^{-5}\\text{ M}$", "$1.0 \\times 10^{-7}\\text{ M}$", "$5.0\\text{ M}$"],
    correctAnswer: "$1.0 \\times 10^{-5}\\text{ M}$",
    explanation: "If $\\text{pH} = 9.0$, then $\\text{pOH} = 14.0 - 9.0 = 5.0$. The hydroxide ion concentration is $[\\text{OH}^-] = 10^{-\\text{pOH}} = 1.0 \\times 10^{-5}\\text{ M}$."
  },
  {
    id: "c_q58",
    question: "Which of the following salts undergoes hydrolysis in water to produce an acidic solution?",
    options: ["$\\text{NaCl}$", "$\\text{CH}_3\\text{COONa}$", "$\\text{NH}_4\\text{Cl}$", "$\\text{KNO}_3$"],
    correctAnswer: "$\\text{NH}_4\\text{Cl}$",
    explanation: "$\\text{NH}_4\\text{Cl}$ is a salt of a weak base ($\\text{NH}_3$) and a strong acid ($\\text{HCl}$). The ammonium ion ($\\text{NH}_4^+$) undergoes cation hydrolysis to produce hydronium ions, making the solution acidic."
  },
  {
    id: "c_q59",
    question: "Which indicator is most suitable for the titration of a weak acid with a strong base, where the equivalence point is in the basic range?",
    options: ["Methyl orange", "Phenolphthalein", "Litmus", "Bromothymol blue"],
    correctAnswer: "Phenolphthalein",
    explanation: "Phenolphthalein has a $\\text{pH}$ transition range of 8.2 to 10.0, making it suitable for titrations of weak acids with strong bases, where the equivalence point is basic."
  },
  {
    id: "c_q60",
    question: "What is the solubility product constant ($K_{sp}$) expression for the sparingly soluble salt silver chromate, $\\text{Ag}_2\\text{CrO}_4$?",
    options: [
      "$K_{sp} = [\\text{Ag}^+][\\text{CrO}_4^{2-}]$",
      "$K_{sp} = [\\text{Ag}^+]^2[\\text{CrO}_4^{2-}]$",
      "$K_{sp} = [2\\text{Ag}^+][\\text{CrO}_4^{2-}]$",
      "$K_{sp} = [\\text{Ag}^+]^2[\\text{CrO}_4^{2-}]^2$"
    ],
    correctAnswer: "$K_{sp} = [\\text{Ag}^+]^2[\\text{CrO}_4^{2-}]$",
    explanation: "The dissolution of the salt is $\\text{Ag}_2\\text{CrO}_4(\\text{s}) \\rightleftharpoons 2\\text{Ag}^+(\\text{aq}) + \\text{CrO}_4^{2-}(\\text{aq})$. The $K_{sp}$ expression is the product of the ion concentrations raised to their stoichiometric coefficients: $[\\text{Ag}^+]^2[\\text{CrO}_4^{2-}]$."
  },

  // --- SECTION V: ELECTROCHEMISTRY & APPLIED CHEMISTRY (61 - 70) ---
  {
    id: "c_q61",
    question: "The masses of different substances liberated or deposited by the same amount of electricity are proportional to their equivalent masses. This statement is:",
    options: [
      "Faraday's first law of electrolysis",
      "the law of definite proportion",
      "Faraday's second law of electrolysis",
      "the law of multiple proportion"
    ],
    correctAnswer: "Faraday's second law of electrolysis",
    explanation: "Faraday's Second Law of Electrolysis states that when the same quantity of electricity is passed through several electrolytes, the masses of the substances liberated are proportional to their chemical equivalent weights."
  },
  {
    id: "c_q62",
    question: "A cell containing $\\text{AlCl}_3$ as an electrolyte is placed in series with another cell containing $\\text{AgNO}_3$ as an electrolyte. What mass of silver is deposited when $18\\text{ g}$ of aluminium is deposited at the cathode? (Take $M_{\\text{Ag}} = 108\\text{ g/mol}$ and $M_{\\text{Al}} = 27\\text{ g/mol}$).",
    options: ["$36\\text{ g}$", "$24\\text{ g}$", "$216\\text{ g}$", "$72\\text{ g}$"],
    correctAnswer: "$216\\text{ g}$",
    explanation: "The equivalent mass of $\\text{Al} = 27 / 3 = 9\\text{ g/eq}$. The equivalent mass of $\\text{Ag} = 108 / 1 = 108\\text{ g/eq}$. According to Faraday's Second Law: $\\frac{m_{\\text{Ag}}}{m_{\\text{Al}}} = \\frac{E_{\\text{Ag}}}{E_{\\text{Al}}} \\implies \\frac{m_{\\text{Ag}}}{18} = \\frac{108}{9} = 12 \\implies m_{\\text{Ag}} = 18 \\times 12 = 216\\text{ g}$."
  },
  {
    id: "c_q63",
    question: "Consider the following diagram used for the electrolytic refining of copper. What is the name of the species indicated by letter 'C'?",
    options: ["Copper sulphate solution", "Strip of pure copper", "Cathode mud", "Anode mud"],
    correctAnswer: "Anode mud",
    explanation: "During the electrolytic refining of copper, impurities (like gold, silver, and platinum) collect at the bottom of the cell below the anode. This is known as anode mud."
  },
  {
    id: "c_q64",
    question: "What reaction takes place at the anode of an electrochemical cell?",
    options: ["Reduction", "Oxidation", "Neutralization", "Hydrolysis"],
    correctAnswer: "Oxidation",
    explanation: "In all electrochemical cells (both galvanic and electrolytic), oxidation (the loss of electrons) occurs at the anode."
  },
  {
    id: "c_q65",
    question: "Which of the following represents the standard cell potential ($E^\\circ_{\\text{cell}}$) of a galvanic cell?",
    options: [
      "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$",
      "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{anode}} - E^\\circ_{\\text{cathode}}$",
      "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} + E^\\circ_{\\text{anode}}$",
      "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{reduction}} \\times E^\\circ_{\\text{oxidation}}$"
    ],
    correctAnswer: "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$",
    explanation: "The standard cell potential is calculated as the standard reduction potential of the cathode minus the standard reduction potential of the anode."
  },
  {
    id: "c_q66",
    question: "A galvanic cell has a standard cell potential $E^\\circ_{\\text{cell}} = +1.10\\text{ V}$. What is the sign of the standard Gibbs free energy change ($\\Delta G^\\circ$) for this cell?",
    options: ["Positive", "Negative", "Zero", "Unpredictable"],
    correctAnswer: "Negative",
    explanation: "The relation is $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$. A positive standard cell potential ($E^\\circ_{\\text{cell}} > 0$) results in a negative Gibbs free energy change ($\\Delta G^\\circ < 0$), indicating a spontaneous reaction."
  },
  {
    id: "c_q67",
    question: "Which of the following is a primary cell that cannot be recharged once its reactants are consumed?",
    options: ["Lead-acid battery", "Lithium-ion battery", "Zinc-carbon dry cell", "Nickel-cadmium battery"],
    correctAnswer: "Zinc-carbon dry cell",
    explanation: "Zinc-carbon batteries are primary cells. Their chemical reactions are irreversible, so they cannot be recharged. Lead-acid and lithium-ion batteries are secondary cells."
  },
  {
    id: "c_q68",
    question: "Which of the following industrial processes is used for the large-scale manufacture of ammonia gas?",
    options: ["Contact process", "Haber process", "Ostwald process", "Hall-Héroult process"],
    correctAnswer: "Haber process",
    explanation: "The Haber-Bosch process synthesizes ammonia from nitrogen and hydrogen gases under high pressure and temperature in the presence of an iron catalyst."
  },
  {
    id: "c_q69",
    question: "What catalyst is used in the Contact Process for the industrial manufacture of sulfuric acid?",
    options: ["Finely divided iron", "Vanadium pentoxide ($\\text{V}_2\\text{O}_5$)", "Platinum gauze", "Nickel metal"],
    correctAnswer: "Vanadium pentoxide ($\\text{V}_2\\text{O}_5$)",
    explanation: "Vanadium pentoxide ($\\text{V}_2\\text{O}_5$) is the catalyst used in the Contact Process to oxidize sulfur dioxide ($\\text{SO}_2$) into sulfur trioxide ($\\text{SO}_3$)."
  },
  {
    id: "c_q70",
    question: "Which of the following polymers is classified as a natural polymer?",
    options: ["Polyethylene", "Nylon-6,6", "Cellulose", "Polystyrene"],
    correctAnswer: "Cellulose",
    explanation: "Cellulose is a natural polymer made of glucose monomers, found in plant cell walls. Polyethylene, nylon, and polystyrene are synthetic polymers."
  },

  // --- SECTION VI: ORGANIC & REACTION CHEMISTRY (71 - 80) ---
  {
    id: "c_q71",
    question: "Combustion of acetylene at about $3000\\,^\\circ\\text{C}$ with oxygen produces an intense hot flame used in welding. In which group of hydrocarbons is this compound classified?",
    options: ["Alkanes", "Aromatics", "Alkenes", "Alkynes"],
    correctAnswer: "Alkynes",
    explanation: "Acetylene (ethyne, $\\text{C}_2\\text{H}_2$) contains a carbon-carbon triple bond, making it the simplest member of the alkyne family of unsaturated hydrocarbons."
  },
  {
    id: "c_q72",
    question: "Copper metal reacts with sulfuric acid to produce copper sulphate, sulfur dioxide and water. Which of the following is the coefficient of $\\text{H}_2\\text{SO}_4$ after balancing this chemical reaction?",
    options: ["6", "1", "2", "3"],
    correctAnswer: "2",
    explanation: "The balanced redox equation is: $\\text{Cu} + 2\\text{H}_2\\text{SO}_4 \\rightarrow \\text{CuSO}_4 + \\text{SO}_2 + 2\\text{H}_2\\text{O}$. Therefore, the stoichiometric coefficient of $\\text{H}_2\\text{SO}_4$ is 2."
  },
  {
    id: "c_q73",
    question: "Nitric acid is a colorless fuming liquid with a boiling point of $83\\,^\\circ\\text{C}$. However, it turns yellow as it stays for a long time. Which of the following accounts for this observed property of nitric acid?",
    options: ["$\\text{NO}_2$", "$\\text{NO}$", "$\\text{NO}_2^-$", "$\\text{NO}_3^-$"],
    correctAnswer: "$\\text{NO}_2$",
    explanation: "Nitric acid slowly undergoes thermal and photochemical decomposition over time: $4\\text{HNO}_3 \\rightarrow 4\\text{NO}_2 + \text{O}_2 + 2\\text{H}_2\\text{O}$. The dissolved nitrogen dioxide gas ($\\text{NO}_2$) gives the acid its yellow color."
  },
  {
    id: "c_q74",
    question: "A student performs an experiment to distinguish different oxides by doing the following experiment. He/she put $100\\text{ mL}$ KI solution in to four different test tubes. He/she acidified each of these solutions with 10 drops of dilute $\\text{H}_2\\text{SO}_4$ solution. He/she added a spatula full of $\\text{CaO}$ in the first, $\\text{Al}_2\\text{O}_3$ in the second, $\\text{Na}_2\\text{O}_2$ in the third and $\\text{P}_4\\text{O}_{10}$ in the fourth test tubes. Finally, he/she added $10\\text{ mL}$ starch solution to each of the four test tubes. In which test tube will he/she observe a color change?",
    options: ["Test tube 2 ($\\text{Al}_2\\text{O}_3$)", "Test tube 3 ($\\text{Na}_2\\text{O}_2$)", "Test tube 4 ($\\text{P}_4\\text{O}_{10}$)", "Test tube 1 ($\\text{CaO}$)"],
    correctAnswer: "Test tube 3 ($\\text{Na}_2\\text{O}_2$)",
    explanation: "Sodium peroxide ($\\text{Na}_2\\text{O}_2$) is a strong oxidizing agent. In acidic solution, it oxidizes iodide ions ($I^-$) to elemental iodine ($I_2$). Iodine reacts with starch to form a deep blue-black complex, resulting in a color change."
  },
  {
    id: "c_q75",
    question: "Which of the following chemical equations represents the reaction that takes place between aluminum metal and hydrochloric acid?",
    options: [
      "$2\\text{AlCl}_3(\\text{aq}) + 3\\text{H}_2(\\text{g}) \\rightarrow 2\\text{Al}(\\text{s}) + 6\\text{HCl}(\\text{aq})$",
      "$2\\text{Al}(\\text{s}) + 6\\text{HCl}(\\text{aq}) \\rightarrow 2\\text{AlCl}_3(\\text{aq}) + 3\\text{H}_2(\\text{g})$",
      "$2\\text{Al} + 6\\text{HCl}(\\text{aq}) \\rightarrow 2\\text{AlCl}_3(\\text{aq})$",
      "$\\text{Al} + \\text{HCl} \\rightarrow \\text{AlCl}_3$"
    ],
    correctAnswer: "$2\\text{Al}(\\text{s}) + 6\\text{HCl}(\\text{aq}) \\rightarrow 2\\text{AlCl}_3(\\text{aq}) + 3\\text{H}_2(\\text{g})$",
    explanation: "Aluminum is more active than hydrogen and displaces it from hydrochloric acid. The balanced chemical equation is $2\\text{Al}(\\text{s}) + 6\\text{HCl}(\\text{aq}) \\rightarrow 2\\text{AlCl}_3(\\text{aq}) + 3\\text{H}_2(\\text{g})$."
  },
  {
    id: "c_q76",
    question: "Consider the following diagram illustrating pathways of carbon dioxide in the environment. Which of the following does NOT contribute to global warming?",
    options: ["B (Cows/Livestock)", "A (Cars/Fossil Fuels)", "D (Industrial Factories)", "C (Trees)"],
    correctAnswer: "C (Trees)",
    explanation: "Trees (C) remove carbon dioxide from the atmosphere during photosynthesis, acting as carbon sinks and helping to reduce global warming. Fossil fuels (A), respiration (B), and factories (D) release carbon dioxide."
  },
  {
    id: "c_q77",
    question: "Which of the following organic functional groups characterizes the family of organic compounds known as carboxylic acids?",
    options: ["$-\\text{OH}$", "$-\\text{CHO}$", "$-\\text{COOH}$", "$-\\text{COO}-$"],
    correctAnswer: "$-\\text{COOH}$",
    explanation: "The carboxyl group ($-\\text{COOH}$) is the defining functional group of carboxylic acids (like acetic acid). $-\\text{OH}$ is for alcohols, $-\\text{CHO}$ is for aldehydes, and $-\\text{COO}-$ is for esters."
  },
  {
    id: "c_q78",
    question: "What organic reaction occurs when an alcohol reacts with a carboxylic acid in the presence of an acid catalyst?",
    options: ["Saponification", "Esterification", "Hydrogenation", "Hydration"],
    correctAnswer: "Esterification",
    explanation: "Esterification is the reaction between an alcohol and a carboxylic acid to produce an ester and water, typically catalyzed by sulfuric acid."
  },
  {
    id: "c_q79",
    question: "Which hydrocarbon is the main component of natural gas?",
    options: ["Methane ($\\text{CH}_4$)", "Ethane ($\\text{C}_2\\text{H}_6$)", "Propane ($\\text{C}_3\\text{H}_8$)", "Butane ($\\text{C}_4\\text{H}_{10}$)"],
    correctAnswer: "Methane ($\\text{CH}_4$)",
    explanation: "Methane ($\\text{CH}_4$) is the simplest alkane and makes up roughly $70\\%$ to $90\\%$ of natural gas."
  },
  {
    id: "c_q80",
    question: "What is the term used to describe organic compounds that have the same molecular formula but different structural arrangements?",
    options: ["Isotopes", "Isomers", "Allotropes", "Homologs"],
    correctAnswer: "Isomers",
    explanation: "Isomers are molecules that share the same molecular formula (same count of atoms) but have different structural shapes, connectivity, or spatial orientations."
  }
];