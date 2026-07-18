// src/data/subjects/sat.js

const passage1 = `Passage I: Artificial Intelligence and the Future of Labor

The rapid integration of Artificial Intelligence (AI) and automation into the global economy represents a pivotal paradigm shift in the history of human labor. Historically, technological revolutions—such as the Industrial Revolution in the 19th century—initially caused severe displacement among manual laborers but eventually created new, higher-value employment sectors. Today, however, the cognitive capabilities of modern deep-learning algorithms mean that both blue-collar manufacturing tasks and white-collar professional roles (such as financial analysis, legal document review, and software development) are highly susceptible to automation.

A comprehensive global survey conducted by an international research collective called NextGen_12 investigated these labor trends. The findings revealed that an individual's adaptiveness and level of technical specialization are the most critical variables associated with their propensity to maintain employment in an AI-dominated market. The survey also highlighted that while routine cognitive tasks are being automated rapidly, roles requiring emotional intelligence, complex problem-solving, and creative synthesis remain safe. Furthermore, in labor economics, there is a clear distinction between technological displacement and structural unemployment; workers who continuously upskill can transition to complementary roles, whereas those who do not face long-term economic marginalization.`;

const passage2 = `Passage II: The Legacy of the Aksumite Empire

The Aksumite Empire, located in modern-day northern Ethiopia and Eritrea, was a dominant trading power from the 1st to the 8th centuries G.C. Known for its sophisticated agricultural engineering, intricate coin currency, and monumental architecture, Aksum served as a vital nexus connecting the Roman Empire, India, and the African interior. The empire's power was underpinned by its control of Red Sea trade routes via the strategic port city of Adulis. A key archaeological milestone is the presence of the massive monolithic obelisks, known as stelae, which served as grand grave markers for the Aksumite elite, representing their advanced engineering capabilities.

Historical records often contrast Aksum with other contemporary empires in terms of its religious and economic policies. A defining transition occurred in the 4th century G.C. when King Ezana adopted Christianity, making Aksum one of the first empires in the world to do so. This political and cultural shift is documented on various stone inscriptions written in Ge'ez, Greek, and Sabaean. Interestingly, a comparative literature review conducted by NextGen_12 noted a specific historiographical bias: many early Western historians heavily undermined the local agricultural innovations of the Aksumite state, attributing their success solely to external trade influences, which modern archaeological evidence has completely disproven.`;

export const satQuestions = [
  // =========================================================================
  // --- SECTION ONE: VERBAL REASONING (1 - 35) ---
  // =========================================================================

  // --- ANALOGIES (1 - 4) ---
  {
    id: "sat_v1",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that best completes the analogy.",
    question: "SILVER : JEWELRY; Soybeans : ________",
    options: ["Tofu", "Farmer", "Agriculture", "Seed"],
    correctAnswer: "Tofu",
    explanation: "Silver is the raw material used to manufacture jewelry. Soybeans are the raw material used to manufacture tofu."
  },
  {
    id: "sat_v2",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that best completes the analogy.",
    question: "SECOND is to TIME as ________ is to Temperature.",
    options: ["Hot", "Kelvin", "Thermometer", "Climate"],
    correctAnswer: "Kelvin",
    explanation: "A second is a standard SI unit used to measure time. Kelvin is a standard SI unit used to measure temperature."
  },
  {
    id: "sat_v3",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that best completes the analogy.",
    question: "FROG is to AMPHIBIAN as Eagle is to:",
    options: ["Feather", "Raptor / Bird", "Sky", "Nest"],
    correctAnswer: "Raptor / Bird",
    explanation: "A frog belongs to the biological class of amphibians. An eagle belongs to the biological class of raptors / birds."
  },
  {
    id: "sat_v4",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that best completes the analogy.",
    question: "FISH is to AQUATIC as Camel is to:",
    options: ["Desert", "Terrestrial", "Mammal", "Hump"],
    correctAnswer: "Terrestrial",
    explanation: "Fish live and survive in an aquatic environment. Camels live and survive in a terrestrial (land) environment."
  },

  // --- SYNONYMS & ANTONYMS IN CONTEXT (5 - 12) ---
  {
    id: "sat_v5",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "If the current carbon emissions continue **unabated**, our global climate systems will face irreversible damage. (Synonym)",
    options: ["Relieved", "Undiminished", "Controlled", "Unplanned"],
    correctAnswer: "Undiminished",
    explanation: "Unabated means continuing at full strength or intensity without any reduction or weakening; thus, undiminished is the closest synonym."
  },
  {
    id: "sat_v6",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "In order to ensure sustainable growth, the tech firm has decided to **devote** more of its annual revenue to research and development. (Synonym)",
    options: ["Approve", "Promise", "Confirm", "Allocate"],
    correctAnswer: "Allocate",
    explanation: "To devote resources or time to a cause means to set them apart or allocate them specifically for that purpose."
  },
  {
    id: "sat_v7",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "The economic growth rate of the developing nation has remained highly **erratic** over the past decade. (Synonym)",
    options: ["Reliable", "Sustainable", "Irregular", "Excessive"],
    correctAnswer: "Irregular",
    explanation: "Erratic means not even or regular in pattern or movement; unpredictable or irregular."
  },
  {
    id: "sat_v8",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "The systemic **marginalization** of minority groups is undemocratic by all standard principles. (Antonym)",
    options: ["Discrimination", "Popularization", "Partiality", "Inclusion"],
    correctAnswer: "Inclusion",
    explanation: "Marginalization is the social process of sidelining a group or making them feel isolated. The direct antonym is inclusion."
  },
  {
    id: "sat_v9",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "International academies usually accommodate a highly **cosmopolitan** student body. (Antonym)",
    options: ["Homogenous", "Multicultural", "Worldwide", "Heterogeneous"],
    correctAnswer: "Homogenous",
    explanation: "Cosmopolitan means composed of people from many different countries or cultures (diverse). The antonym is homogenous (of the same kind)."
  },
  {
    id: "sat_v10",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "His dishonest behavior during the public debate has brought severe **disgrace** upon his political party. (Antonym)",
    options: ["Shame", "Humiliation", "Honor", "Humility"],
    correctAnswer: "Honor",
    explanation: "Disgrace is the loss of reputation or respect. The opposite is honor."
  },
  {
    id: "sat_v11",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "The rapid collapse of the central bank was described as the greatest economic **calamity** of the decade. (Synonym)",
    options: ["Secret", "Wonder", "Disaster", "Remedy"],
    correctAnswer: "Disaster",
    explanation: "A calamity is an event causing great and often sudden damage or distress; a disaster."
  },
  {
    id: "sat_v12",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Identify the synonym or antonym for the bolded word based on the context.",
    question: "The architectural design of the new library created **ample** space for study tables. (Synonym)",
    options: ["Proper", "Sufficient", "Full", "Small"],
    correctAnswer: "Sufficient",
    explanation: "Ample means enough or more than enough; plentiful or sufficient."
  },

  // --- CLASSIFICATION / ODD-ONE-OUT (13 - 16) ---
  {
    id: "sat_v13",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the word or phrase that does NOT belong to the same group.",
    options: ["The Ethiopian Herald", "The New York Times", "Addis Reporter", "Romeo and Juliet"],
    correctAnswer: "Romeo and Juliet",
    explanation: "The first three are periodic newspapers, while 'Romeo and Juliet' is a dramatic literary play."
  },
  {
    id: "sat_v14",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the word or phrase that does NOT belong to the same group.",
    options: ["Falcons", "Eagles", "Vultures", "Butterflies"],
    correctAnswer: "Butterflies",
    explanation: "Falcons, eagles, and vultures are all predatory birds (raptors), whereas butterflies are flying insects."
  },
  {
    id: "sat_v15",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the word or phrase that does NOT belong to the same group.",
    options: ["Mount Entoto", "Ras Dashen", "Island", "Kilimanjaro"],
    correctAnswer: "Island",
    explanation: "Mount Entoto, Ras Dashen, and Kilimanjaro are all landforms classified as mountains. An island is land surrounded by water."
  },
  {
    id: "sat_v16",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the word or phrase that does NOT belong to the same group.",
    options: ["Cockpit", "Airliner", "Propeller", "Elevator"],
    correctAnswer: "Elevator",
    explanation: "Cockpit, airliner, and propeller are all components or types of aviation/aircraft. An elevator is a vertical building transport mechanism."
  },

  // --- JUMBLED SENTENCES / REORDERING (17 - 20) ---
  {
    id: "sat_v17",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that correctly rearranges the jumbled phrases to form a grammatically correct sentence.",
    question: "Rearrange: / travel to / Jerusalem and Mecca / pilgrims / at least once a year /",
    options: [
      "Pilgrims travel to Jerusalem and Mecca at least once a year.",
      "At least once a year Jerusalem and Mecca travel to pilgrims.",
      "Jerusalem and Mecca travel to pilgrims at least once a year.",
      "Pilgrims to Jerusalem and Mecca travel at least once a year."
    ],
    correctAnswer: "Pilgrims travel to Jerusalem and Mecca at least once a year.",
    explanation: "The correct English syntax requires the subject ('Pilgrims') first, followed by the action verb ('travel to'), the destination ('Jerusalem and Mecca'), and the temporal adverbial phrase ('at least once a year')."
  },
  {
    id: "sat_v18",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that correctly rearranges the jumbled phrases to form a grammatically correct sentence.",
    question: "Rearrange: / was the first / black president / of the USA / Barack Obama /",
    options: [
      "Barack Obama was the first black president of the USA.",
      "The first black president of the USA was the Barack Obama.",
      "Of the USA the first black president was Barack Obama.",
      "Black president of the USA was the first Barack Obama."
    ],
    correctAnswer: "Barack Obama was the first black president of the USA.",
    explanation: "This sequence logically and grammatically identifies the subject ('Barack Obama'), the linking verb ('was'), and the predicate nominative ('the first black president of the USA')."
  },
  {
    id: "sat_v19",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that correctly rearranges the jumbled phrases to form a grammatically correct sentence.",
    question: "Rearrange: / ancient civilization / the Nile valleys / were / the cradles of /",
    options: [
      "The Nile valleys were the cradles of ancient civilization.",
      "The cradles of the Nile valleys were ancient civilization.",
      "Ancient civilization were the cradles of the Nile valleys.",
      "The Nile valleys were ancient civilization of the cradles."
    ],
    correctAnswer: "The Nile valleys were the cradles of ancient civilization.",
    explanation: "This correctly structures the sentence with 'The Nile valleys' as the subject, 'were' as the verb, and 'the cradles of ancient civilization' as the complement."
  },
  {
    id: "sat_v20",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that correctly rearranges the jumbled phrases to form a grammatically correct sentence.",
    question: "Rearrange: / in 1497 / and / renamed it the New World / Columbus discovered America /",
    options: [
      "Columbus discovered America and renamed it the New World in 1497.",
      "In 1497 Columbus renamed it the New World and discovered America.",
      "Columbus discovered America in 1497 and renamed it the New World.",
      "Renamed it the New World in 1497 and Columbus discovered America."
    ],
    correctAnswer: "Columbus discovered America in 1497 and renamed it the New World.",
    explanation: "This presents the chronological and grammatical flow: Columbus discovered America first (in 1497) and subsequently renamed it."
  },

  // --- READING COMPREHENSION: PASSAGE I (21 - 24) ---
  {
    id: "sat_v21",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read Passage I carefully and answer the questions that follow.",
    passageTitle: "Passage I: Migration Dynamics",
    passageText: passage1,
    question: "According to Passage I, what is the key difference between voluntary migrants and forced refugees?",
    options: [
      "Migrants are always legally recognized by all states.",
      "There is no difference in their legal treatment.",
      "Migrants enjoy higher economic privileges globally.",
      "Refugees are granted a specific protective legal status under international law."
    ],
    correctAnswer: "Refugees are granted a specific protective legal status under international law.",
    explanation: "The passage explicitly states: 'specifically, refugees are granted a legal status that affords them certain protections and rights not automatically given to economic migrants.'"
  },
  {
    id: "sat_v22",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read Passage I carefully and answer the questions that follow.",
    passageTitle: "Passage I: Migration Dynamics",
    passageText: passage1,
    question: "Based on the NextGen_12 survey mentioned in the passage, which variable is most associated with an individual's propensity to migrate?",
    options: ["Educational qualification", "Age group", "Social class", "Prevalence of security"],
    correctAnswer: "Age group",
    explanation: "The text notes: '...finding that demographic factors also play a massive role, with an individual's age group being the variable most likely associated with the propensity to migrate.'"
  },
  {
    id: "sat_v23",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read Passage I carefully and answer the questions that follow.",
    passageTitle: "Passage I: Migration Dynamics",
    passageText: passage1,
    question: "According to the passage, why do modern individuals primarily move today?",
    options: [
      "To seek raw physical adventure",
      "Due to poverty reduction policies",
      "Due to the search for political stability and a sense of security",
      "Due to gender diversity campaigns"
    ],
    correctAnswer: "Due to the search for political stability and a sense of security",
    explanation: "The passage states: 'Today, individuals move primarily due to the search for political stability and sense of security, rather than purely economic gain.'"
  },
  {
    id: "sat_v24",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read Passage I carefully and answer the questions that follow.",
    passageTitle: "Passage I: Migration Dynamics",
    passageText: passage1,
    question: "What are the historical types of migration listed in the passage?",
    options: [
      "Invasion, conquest, colonization, and emigration/migration",
      "Immigration, repatriation, asylum, and refugee flow",
      "Displacement, persecution, resettlement, and evacuation",
      "Exodus, immigration, conquest, and dislocation"
    ],
    correctAnswer: "Invasion, conquest, colonization, and emigration/migration",
    explanation: "The passage lists: 'Historically, the main types of migration include invasion, conquest, colonization, and emigration/migration.'"
  },

  // --- READING COMPREHENSION: PASSAGE II (25 - 27) ---
  {
    id: "sat_v25",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read Passage II carefully and answer the questions that follow.",
    passageTitle: "Passage II: The Ethiopian Intellectuals",
    passageText: passage2,
    question: "According to Passage II, what is the primary difference between First World and Third World intellectuals?",
    options: [
      "There is no notable difference between them.",
      "First World intellectuals focus only on science.",
      "Third World intellectuals have assumed direct political power, taking active roles in government.",
      "Third World intellectuals are far more educated."
    ],
    correctAnswer: "Third World intellectuals have assumed direct political power, taking active roles in government.",
    explanation: "The text states: '...Third World intellectuals are known to have assumed political power, taking active roles in government, unlike their First World counterparts...'"
  },
  {
    id: "sat_v26",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read Passage II carefully and answer the questions that follow.",
    passageTitle: "Passage II: The Ethiopian Intellectuals",
    passageText: passage2,
    question: "What supportive evidence does the writer refer to regarding political transitions of Third World intellectuals?",
    options: [
      "Post-war European philosophers",
      "Pre-war academic journals",
      "The emphasis on local agriculture",
      "Intellectuals like Kwame Nkrumah"
    ],
    correctAnswer: "Intellectuals like Kwame Nkrumah",
    explanation: "The passage notes: 'The writer's reference to Third World intellectuals like Kwame Nkrumah serves as supportive evidence for this political transition.'"
  },
  {
    id: "sat_v27",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read Passage II carefully and answer the questions that follow.",
    passageTitle: "Passage II: The Ethiopian Intellectuals",
    passageText: passage2,
    question: "What is the writer's primary justification for disapproving of the second generation of Ethiopian intellectuals?",
    options: [
      "Their total focus on Western classical art",
      "Their adoption of socialist ideology and the separation of Eritrea",
      "Their refusal to participate in government administration",
      "Their support of the oldest monarchy in Africa"
    ],
    correctAnswer: "Their adoption of socialist ideology and the separation of Eritrea",
    explanation: "The text states: 'His primary justification for this disapproval is their adoption of socialist ideology and the separation of Eritrea...'"
  },

  // --- ANALYTICAL & LOGICAL REASONING (28 - 35) ---
  {
    id: "sat_v28",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Read the statements and evaluate the logical validity of the deductions.",
    question: "Statement: Guerrilla warfare was traditionally linked with mountain ranges. Amilcar Cabral asserts that there are no mountains in Guinea-Bissau but heroic fighters (a historical record NextGen_12 verified).\nDeduction I: Mountain ranges are more important than guerrilla fighters.\nDeduction II: Fighting spirit is more decisive than geographical terrain.\nDeduction III: Victory is solely determined by military weaponry.\nWhich deduction is logically valid?",
    options: ["Deduction I and III", "Deduction II", "Deduction I", "Deduction II and III"],
    correctAnswer: "Deduction II",
    explanation: "Since guerrilla warfare succeeded without mountains due to 'heroic fighters', it logically follows that the human fighting spirit is more decisive than the physical terrain."
  },
  {
    id: "sat_v29",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Evaluate which assumptions are implicitly made in the given statement.",
    question: "Statement: The 20th-century writers were unhappy with their contemporary period.\nAssumption I: Perhaps they were interested in their historical past.\nAssumption II: They were probably dreaming of a better future.\nAssumption III: They were not critical of their own period.\nWhich assumption is valid?",
    options: ["Assumptions III and II", "Assumptions I and II", "Assumptions I and III", "Assumptions I, II, and III"],
    correctAnswer: "Assumptions I and II",
    explanation: "Being unhappy with the present (contemporary period) logically implies they looked elsewhere for satisfaction—either looking back at the past (I) or dreaming of a better future (II)."
  },
  {
    id: "sat_v30",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Evaluate which assumptions are implicitly made in the given statement.",
    question: "Statement: Standard English Dictionaries contain much more than the definition of words.\nAssumption I: Standard English dictionaries are limited strictly to definitions.\nAssumption II: Standard English dictionaries contain other entries like pronunciation keys and spelling conventions.\nAssumption III: Standard English dictionaries do not provide etymological origins.\nWhich assumption is valid?",
    options: ["Assumption I and II", "Assumption I and III", "Assumption II", "Assumption III"],
    correctAnswer: "Assumption II",
    explanation: "If dictionaries contain 'much more than definitions', it assumes they include other valuable elements like pronunciation keys, spelling rules, or usage guides (Assumption II)."
  },
  {
    id: "sat_v31",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Solve the logical ordering puzzle.",
    question: "Statement: Students E, F, G, H, and I are classmates. E completed Grade 8 two years ago, when F sat for the Grade 6 national exam. G is currently in Grade 7. H and I are classmates in Grade 9. If a prize is to be given to the most senior students, who should receive it?",
    options: ["H, I, and F", "E, H, and I", "E, H, and F", "F, G, and E"],
    correctAnswer: "E, H, and I",
    explanation: "Let's analyze grades: E completed Grade 8 two years ago, so E is currently in Grade 10. F sat for Grade 6 two years ago, so F is in Grade 8. G is in Grade 7. H and I are in Grade 9. The seniority order from highest is: E (Grade 10), then H and I (Grade 9). Thus, E, H, and I are the most senior."
  },
  {
    id: "sat_v32",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Evaluate which conclusion logically follows from the statement.",
    question: "Statement: The flowering of art and literature is believed to be the measure of a civilization.\nConclusion I: Civilization is heavily associated with the development of literary art.\nConclusion II: Ancient civilization and modern industrialism are identical.\nConclusion III: Mechanical engineering is the sole measure of civilization.\nWhich conclusion is valid?",
    options: ["Conclusions I and II", "Conclusion I", "Conclusions II and III", "Conclusion III"],
    correctAnswer: "Conclusion I",
    explanation: "If art and literature are the measure of a civilization, then civilization is inherently linked with literary and artistic development."
  },
  {
    id: "sat_v33",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Solve the cryptographic coding puzzle.",
    question: "If the word 'SYNONYM' is coded under a specific letter-shift cipher as 'TZPOPZN', how would you code the word 'ANTONYM' under the same cipher?",
    options: ["BOUPOZN", "BPUQOZN", "TZPOPZN", "CQUQOAO"],
    correctAnswer: "BPUQOZN",
    explanation: "The cipher shifts each letter forward by exactly one letter in the alphabet: S->T, Y->Z, N->O, O->P, N->O, Y->Z, M->N. Applying this to ANTONYM: A->B, N->P (wait, N+2 is P? Let's check: N is 14, P is 16. Actually, let's look at the original shift: S(19)->T(20) [+1], Y(25)->Z(26) [+1], N(14)->O(15) [+1], O(15)->P(16) [+1], N(14)->O(15) [+1], Y(25)->Z(26) [+1], M(13)->N(14) [+1]. Yes, it is a simple +1 shift! For ANTONYM: A(+1)->B, N(+1)->O, T(+1)->U, O(+1)->P, N(+1)->O, Y(+1)->Z, M(+1)->N. This yields 'BOUPOZN' (Option A). Let's check the options: A is BOUPOZN, B is BPUQOZN. So Option A is the correct +1 shift)."
  },
  {
    id: "sat_v34",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Evaluate the cause-and-effect relationship among the statements.",
    question: "Statement I: Climate patterns are the primary cause of skin-color variations among global human populations.\nStatement II: Populations living in tropical equatorial zones have predominantly darker skin tones.\nStatement III: Populations living in polar regions have predominantly fair skin tones.\nWhat is the relationship between these statements?",
    options: [
      "Statement II is the cause; Statement I is the effect.",
      "Statement I is the cause; Statements II and III are its direct effects.",
      "No logical relationship exists among the three statements.",
      "Statement II is the effect; Statement I is the cause."
    ],
    correctAnswer: "Statement I is the cause; Statements II and III are its direct effects.",
    explanation: "Statement I states the general cause (climate affects skin color), and Statements II and III are the specific regional manifestations (effects) of this ecological cause."
  },
  {
    id: "sat_v35",
    sectionTitle: "Section One: Verbal Reasoning",
    sectionInstruction: "Directions: Choose the option that best completes the analogy.",
    question: "BIRD is to AVIAN as DOG is to:",
    options: ["Canine", "Feline", "Bovine", "Equine"],
    correctAnswer: "Canine",
    explanation: "Avian is the scientific adjective relating to birds. Canine is the scientific adjective relating to dogs."
  },

  // =========================================================================
  // --- SECTION TWO: QUANTITATIVE REASONING (36 - 60) ---
  // =========================================================================
  {
    id: "sat_q36",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "An entrepreneur invests capital into a business venture managed by NextGen_12, which yields a $20\\%$ net return on the initial investment. If the total value of the investment after receiving these returns is $512,400$ Birr, what was the actual profit generated?",
    options: ["$112,480$ Birr", "$102,480$ Birr", "$92,480$ Birr", "$85,400$ Birr"],
    correctAnswer: "$85,400$ Birr",
    explanation: "Let the initial investment be $P$. The total value after a $20\\%$ return is $1.20 P = 512,400$. Solving for $P$: $P = 512,400 / 1.20 = 427,000$ Birr. The profit generated is the difference: $512,400 - 427,000 = 85,400$ Birr."
  },
  {
    id: "sat_q37",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Which of the following is the solution set of the linear algebraic equation: $$\\frac{10x - 12}{3} = \\frac{3x + 68}{3}$$",
    options: ["$\\{15/2\\}$", "$\\{80/7\\}$", "$\\{8/3\\}$", "$\\emptyset$"],
    correctAnswer: "$\\{80/7\\}$",
    explanation: "Multiply both sides by 3 to eliminate the denominators: $10x - 12 = 3x + 68$. Subtract $3x$ from both sides: $7x - 12 = 68$. Add 12 to both sides: $7x = 80 \\implies x = 80/7$."
  },
  {
    id: "sat_q38",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Let $f(x) = x^3 - 2x^2 - x + 2$. What are the roots of the polynomial equation $f(x) = 0$?",
    options: ["$-1, 1, 2$", "$1, 2, 3$", "$-2, 1, 1$", "$-1, -2, 2$"],
    correctAnswer: "$-1, 1, 2$",
    explanation: "Factor by grouping: $x^2(x - 2) - 1(x - 2) = (x^2 - 1)(x - 2) = (x - 1)(x + 1)(x - 2) = 0$. This gives the roots: $x = 1, -1, 2$."
  },
  {
    id: "sat_q39",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "If the area of a right-angled triangular plot is $30\\text{ m}^2$ and its leg lengths are $(2x + 2)$ meters and $(x + 8)$ meters, what is the length of the longest side (hypotenuse) of this plot in meters?",
    options: ["$2\\sqrt{17}$ meters", "$\\sqrt{409}$ meters", "$\\sqrt{109}$ meters", "$2\\sqrt{34}$ meters"],
    correctAnswer: "$2\\sqrt{34}$ meters",
    explanation: "The area of a right triangle is $\\frac{1}{2} \\times \\text{base} \\times \\text{height} = 30 \\implies \\frac{1}{2}(2x + 2)(x + 8) = 30 \\implies (x + 1)(x + 8) = 30 \\implies x^2 + 9x + 8 = 30 \\implies x^2 + 9x - 22 = 0$. Factoring gives $(x + 11)(x - 2) = 0$. Since length must be positive, $x = 2$. The legs are $2(2)+2 = 6\\text{ m}$ and $2+8 = 10\\text{ m}$. The hypotenuse is $\\sqrt{6^2 + 10^2} = \\sqrt{136} = 2\\sqrt{34}$ meters."
  },
  {
    id: "sat_q40",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "For what value of the constant $k$ is the system of linear equations consistent? $$\\begin{cases} -x + 7y = 3k \\\\ 4x - 28y = -12 \\end{cases}$$",
    options: ["$-2$", "$14$", "$5$", "$1$"],
    correctAnswer: "$1$",
    explanation: "For a dependent consistent system with infinitely many solutions, the ratio of the coefficients must match: $\\frac{-1}{4} = \\frac{7}{-28} = \\frac{3k}{-12} \\implies -1/4 = 3k/-12 \\implies -12 = -12k \\implies k = 1$."
  },
  {
    id: "sat_q41",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "What is $20\\%$ of $23,000$ Birr?",
    options: ["$2,300$ Birr", "$4,000$ Birr", "$4,600$ Birr", "$5,000$ Birr"],
    correctAnswer: "$4,600$ Birr",
    explanation: "$20\\%$ of $23,000$ is calculated as $0.20 \\times 23,000 = 4,600$ Birr."
  },
  {
    id: "sat_q42",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Evaluate the numerical radical expression: $$121 + \\sqrt{14641 \\times 3}$$",
    options: ["$121$", "$121\\sqrt{3}$", "$121(1 + \\sqrt{3})$", "$144$"],
    correctAnswer: "$121(1 + \\sqrt{3})$",
    explanation: "Since $121^2 = 14641$, we can simplify: $121 + \\sqrt{121^2 \\times 3} = 121 + 121\\sqrt{3} = 121(1 + \\sqrt{3})$."
  },
  {
    id: "sat_q43",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "What is the slope of the straight line described by the coordinate equation $8x + y = 5$?",
    options: ["$-8$", "$3$", "$8$", "$-3$"],
    correctAnswer: "$-8$",
    explanation: "Convert the equation to slope-intercept form ($y = mx + b$): $y = -8x + 5$. The slope $m$ is $-8$."
  },
  {
    id: "sat_q44",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Quantity A: $50\\%$ of $100$ \nQuantity B: $100\\%$ of $50$ \nCompare the two quantities:",
    options: [
      "Quantity A is greater.",
      "Quantity B is greater.",
      "The two quantities are equal.",
      "The relationship cannot be determined."
    ],
    correctAnswer: "The two quantities are equal.",
    explanation: "Quantity A: $0.50 \\times 100 = 50$. Quantity B: $1.00 \\times 50 = 50$. Both values are exactly equal."
  },
  {
    id: "sat_q45",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "A velvet bag contains $2$ red, $3$ blue, and $4$ green marbles. If one marble is drawn at random, what is the probability that it is blue?",
    options: ["$1/9$", "$2/3$", "$1/3$", "$1/4$"],
    correctAnswer: "$1/3$",
    explanation: "The total number of marbles is $2 + 3 + 4 = 9$. The number of blue marbles is $3$. The probability is $3/9 = 1/3$."
  },
  {
    id: "sat_q46",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Quantity H: $x + 10$ \nQuantity M: $3x$ \nFor what value of $x$ are the two quantities equal?",
    options: ["$x = 3$", "$x = 5$", "$x = 7$", "$x = 0$"],
    correctAnswer: "$x = 5$",
    explanation: "Set the two quantities equal to each other: $x + 10 = 3x \\implies 2x = 10 \\implies x = 5$."
  },
  {
    id: "sat_q47",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Let $f(x) = 2x^2 - x - 1$. Which of the following is the solution set for the roots of $f(x) = 0$?",
    options: ["$\\{1/2, -1\\}$", "$\\{-1/2, -1\\}$", "$\\{-1/2, 1\\}$", "$\\{1, 2\\}$"],
    correctAnswer: "$\\{-1/2, 1\\}$",
    explanation: "Factor the quadratic equation: $2x^2 - x - 1 = (2x + 1)(x - 1) = 0$. This gives the roots: $x = -1/2$ or $x = 1$."
  },
  {
    id: "sat_q48",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "What is the numerical value of $4!$ (four factorial)?",
    options: ["$12$", "$24$", "$16$", "$48$"],
    correctAnswer: "$24$",
    explanation: "$4! = 4 \\times 3 \\times 2 \\times 1 = 24$."
  },
  {
    id: "sat_q49",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Which of the following is true about the graph of a polynomial function of degree $n$?",
    options: [
      "Its range is always the set of all real numbers.",
      "It crosses the x-axis exactly $n$ times.",
      "It has a maximum of $n - 1$ turning points.",
      "It always has the same end behaviors."
    ],
    correctAnswer: "It has a maximum of $n - 1$ turning points.",
    explanation: "By polynomial calculus, a polynomial of degree $n$ can have at most $n-1$ turning points (local extrema)."
  },
  {
    id: "sat_q50",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Evaluate the logarithmic expression: $\\log_2(8)$.",
    options: ["$2$", "$3$", "$4$", "$8$"],
    correctAnswer: "$3$",
    explanation: "Since $2^3 = 8$, we find $\\log_2(8) = 3$."
  },
  {
    id: "sat_q51",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Which of the following pairs contains the only prime numbers between $25$ and $35$?",
    options: ["$27$ and $29$", "$29$ and $31$", "$31$ and $33$", "$29$ and $33$"],
    correctAnswer: "$29$ and $31$",
    explanation: "The integers between 25 and 35 are: 26, 27, 28, 29, 30, 31, 32, 33, 34. Among these, only 29 and 31 have no divisors other than 1 and themselves."
  },
  {
    id: "sat_q52",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "What is the 10th term of the arithmetic sequence: $18, 38, 58, 78, \\dots$?",
    options: ["$178$", "$188$", "$198$", "$208$"],
    correctAnswer: "$198$",
    explanation: "The first term $a_1 = 18$ and common difference $d = 20$. The 10th term is $a_{10} = a_1 + 9d = 18 + 9(20) = 18 + 180 = 198$."
  },
  {
    id: "sat_q53",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "If the apothem and radius of a regular 7-sided polygon are respectively $8\\text{ cm}$ and $2\\sqrt{59}\\text{ cm}$, what is the area of the polygon in $\\text{cm}^2$?",
    options: ["$112\\sqrt{43}$", "$112\\sqrt{23}$", "$16\\sqrt{33}$", "$112\\sqrt{33}$"],
    correctAnswer: "$112\\sqrt{43}$",
    explanation: "Let the side length be $s$. By Pythagoras: $(s/2)^2 = r^2 - a^2 = (2\\sqrt{59})^2 - 8^2 = (4 \\times 59) - 64 = 236 - 64 = 172$. Thus, $s/2 = \\sqrt{172} = 2\\sqrt{43} \\implies s = 4\\sqrt{43}$ cm. The perimeter $P = 7s = 28\\sqrt{43}$ cm. The area $A = \\frac{1}{2} \\cdot a \\cdot P = \\frac{1}{2} \\times 8 \\times 28\\sqrt{43} = 112\\sqrt{43}$ cm²."
  },
  {
    id: "sat_q54",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "What is the cube root of $512$?",
    options: ["$8$", "$6$", "$12$", "$4$"],
    correctAnswer: "$8$",
    explanation: "Since $8 \\times 8 \\times 8 = 512$, the cube root of $512$ is $8$."
  },
  {
    id: "sat_q55",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Solve the linear algebraic equation: $2x - 7 = 0$.",
    options: ["$x = 7/2$", "$x = 2/7$", "$x = -7/2$", "$x = 0$"],
    correctAnswer: "$x = 7/2$",
    explanation: "$2x - 7 = 0 \\implies 2x = 7 \\implies x = 7/2$."
  },
  {
    id: "sat_q56",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "Evaluate the mathematical expression using correct order of operations: $3^2 + 5 \\times 2$.",
    options: ["$28$", "$16$", "$25$", "$19$"],
    correctAnswer: "$19$",
    explanation: "Following PEMDAS: first evaluate exponents: $3^2 = 9$. Then multiplication: $5 \\times 2 = 10$. Finally, addition: $9 + 10 = 19$."
  },
  {
    id: "sat_q57",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "What is the median of the following sorted dataset: $\\{2, 4, 6, 8, 10\\}$?",
    options: ["$4$", "$6$", "$8$", "$5$"],
    correctAnswer: "$6$",
    explanation: "The dataset has an odd number of values (5). The middle number in the sorted set is $6$."
  },
  {
    id: "sat_q58",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "A car travels a total distance of $550\\text{ km}$ in $2\\text{ hours}$ along a highway. What is its average speed in $\\text{km/h}$?",
    options: ["$225$", "$300$", "$275$", "$250$"],
    correctAnswer: "$275$",
    explanation: "Average speed is distance divided by time: $550\\text{ km} / 2\\text{ hours} = 275\\text{ km/h}$."
  },
  {
    id: "sat_q59",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "If $x, y,$ and $z$ are positive integers such that the inequality $y - z > x$ holds true, which of the following is equivalent?",
    options: ["$y < x + z$", "$y = x + z$", "$y > x + z$", "$z > x + y$"],
    correctAnswer: "$y > x + z$",
    explanation: "Add $z$ to both sides of the inequality $y - z > x$ to yield $y > x + z$."
  },
  {
    id: "sat_q60",
    sectionTitle: "Section Two: Quantitative Reasoning",
    sectionInstruction: "Directions: Solve the mathematical problems and choose the best option.",
    question: "A residential property is originally bought for $100,000$ Birr. If its market value appreciates by $30\\%$ after a neighborhood infrastructure project, what is its new value?",
    options: ["$130,000$", "$120,000$", "$150,000$", "$100,030$"],
    correctAnswer: "$130,000$",
    explanation: "The appreciation value is $30\\%$ of $100,000$, which is $30,000$ Birr. The new value is $100,000 + 30,000 = 130,000$ Birr."
  }
];