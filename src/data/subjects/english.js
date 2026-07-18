// src/data/subjects/english.js

const passage1 = `The Ethiopian coffee ceremony, fundamentally recognized as "Buna", is an intricate and quintessential social ritual that transcends the mere consumption of a beverage, serving as a cornerstone of communal life. In Ethiopian culture, hosting this ceremony is considered a high honor and a primary expression of hospitality, respect, and deep-rooted friendship. The process is traditionally conducted by a young woman of the household, clad in a "Habesha Kemis"—a traditional ankle-length, hand-woven white cotton dress adorned with highly detailed and colorful embroidery along its borders.

The preparation of the coffee is a slow, methodical art form that demands patience from both the host and the gathered guests. The ritual begins with washing raw green coffee beans over a small charcoal brazier to strip away dust and outer husks. Following this, the clean beans are placed onto a flat iron pan and slowly roasted over the charcoal. The host continuously shakes the pan to ensure an even, uniform roast. As the beans darken and become glisteningly oily, the rich, complex aromatic smoke is gently fanned towards the guests, who draw it in to appreciate the quality of the roast.

Once roasted, the beans are crushed in a heavy wooden mortar and pestle, known as a "Mukecha". The resulting grounds are carefully transferred into a "Jebena"—a globular earthenware pot with a long neck and a straw plug. After water is added and the mixture is boiled over the hot coals, the coffee is elegantly poured in a single, continuous stream into small, handleless ceramic cups, called "Sini", arranged on a wooden tray. To complete the social gathering, traditional foods such as popcorn, roasted barley ("Kolo"), or home-baked bread are served alongside the strong, spiced brew.

Beyond its sensory appeal, the Buna ceremony is a vital social mechanism in Ethiopian society, serving as an egalitarian forum where community news is exchanged, family updates are shared, and disputes are mediated by elders. The prolonged nature of the three separate rounds of brewing—known as "Abol", "Tona", and "Baraka"—gives participants ample time to engage in deep discussions, reinforcing communal bonds and solidifying the mutual support structures essential to rural and urban neighborhoods alike.`;

const passage2 = `The Ethiopian Wolf (Canis simensis), colloquially referred to as the Semien Fox, is arguably the world’s most critically endangered canid, with its remaining populations hanging precariously in the balance. Unlike most of their global wolf counterparts, which hunt in highly structured packs to bring down large ungulates, the Ethiopian Wolf is a solitary, highly specialized hunter of small afroalpine rodents. Its survival is tied directly to the health of rodent populations in high-altitude afroalpine grasslands and heathlands, particularly in the Bale Mountains and the Semien Mountains National Park.

Over the last half-century, rapid anthropogenic pressures have accelerated the decline of the species, driving them to the brink of extinction. The expansion of high-altitude agriculture and sheep grazing has led to severe habitat fragmentation, isolating the remaining wolves into disjointed, vulnerable ecological islands. This forced confinement limits their genetic exchange and increases territorial conflicts, as natural corridors are replaced by human settlements. Furthermore, as agricultural fields creep higher up the mountain slopes, the delicate alpine ecosystem is altered, directly reducing the density of their primary prey.

The proximity of agricultural land and human settlements has also brought the wolves into direct, daily contact with domestic dogs. This interaction has introduced devastating viral pathogens to the wolf population, most notably rabies and canine distemper, which can wipe out entire packs within weeks. Compounding these threats is the risk of hybridization (interbreeding) with feral domestic dogs, which threatens to dilute the genetic purity of this ancient canid lineage, potentially erasing millions of years of evolutionary adaptation.

To mitigate these existential threats, the Ethiopian Wolf Conservation Programme (EWCP) has implemented a multi-faceted approach combining scientific intervention and community integration. Oral rabies vaccination campaigns for domestic dogs surrounding the parks have successfully created protective immune barriers, significantly reducing disease transmission. Simultaneously, community-led initiatives educate local farmers on sustainable grazing practices, highlighting how protecting the wolves—as apex predators that regulate crop-damaging rodent populations—naturally benefits their own agricultural productivity.`;

export const englishQuestions = [
  // --- SECTION I: READING COMPREHENSION (1 - 20) ---
  {
    id: "eng_q1",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "The primary purpose of the Buna ceremony in Ethiopian society is to:",
    options: [
      "Ensure coffee is roasted under professional commercial standards",
      "Act as an essential social mechanism for bonding, news sharing, and dispute resolution",
      "Promote the export of hand-woven cotton garments",
      "Demonstrate advanced earthenware clay-making techniques to guests"
    ],
    correctAnswer: "Act as an essential social mechanism for bonding, news sharing, and dispute resolution",
    explanation: "The fourth paragraph highlights that the ceremony serves as an 'egalitarian forum where community news is exchanged... and disputes are mediated.'"
  },
  {
    id: "eng_q2",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "Which of the following describes the correct chronological sequence of the coffee preparation process?",
    options: [
      "Roasting, washing, crushing in the Mukecha, brewing in the Jebena",
      "Washing, roasting, crushing in the Mukecha, brewing in the Jebena",
      "Crushing in the Mukecha, washing, roasting, pouring into Sini",
      "Brewing in the Jebena, roasting, washing, serving with Kolo"
    ],
    correctAnswer: "Washing, roasting, crushing in the Mukecha, brewing in the Jebena",
    explanation: "Paragraphs 2 and 3 outline the steps: washing first, then roasting on a pan, crushing in the Mukecha, and finally transferring to the Jebena."
  },
  {
    id: "eng_q3",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "Based on Paragraph 1, the 'Habesha Kemis' is characterized by:",
    options: [
      "A dark woolen material with modern plastic buttons",
      "An ankle-length, hand-woven white cotton dress with colorful embroidered borders",
      "A short leather apron used to prevent charcoal stains",
      "A colorful silk head covering worn strictly by elders"
    ],
    correctAnswer: "An ankle-length, hand-woven white cotton dress with colorful embroidered borders",
    explanation: "Paragraph 1 explicitly describes it as 'an ankle-length white hand-woven cotton garment with colorful embroidered borders.'"
  },
  {
    id: "eng_q4",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "Why does the host continuously shake the roasting pan over the charcoal stove?",
    options: [
      "To prevent the charcoal brazier from extinguishing",
      "To disperse the heat quickly and ensure the beans roast uniformly",
      "To crush the hard outer husks of the green beans",
      "To signal to the guests that the first round is starting"
    ],
    correctAnswer: "To disperse the heat quickly and ensure the beans roast uniformly",
    explanation: "Paragraph 2 states: 'The host continuously shakes the pan to ensure an even, uniform roast.'"
  },
  {
    id: "eng_q5",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "What physical characteristics define a traditional 'Jebena' as described in the text?",
    options: [
      "A wooden, flat-bottomed vessel with an open top",
      "A globular earthenware pot with a long neck and a straw plug",
      "A metal cylinder with handleless small ceramic parts",
      "An imported glass pot with handleless cups"
    ],
    correctAnswer: "A globular earthenware pot with a long neck and a straw plug",
    explanation: "Paragraph 3 describes the Jebena as 'a globular earthenware pot with a long neck and a straw plug.'"
  },
  {
    id: "eng_q6",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "Which of the following represents the correct names of the three rounds of coffee served during the ceremony?",
    options: [
      "Jebena, Sini, Buna",
      "Habesha, Kemis, Mukecha",
      "Abol, Tona, Baraka",
      "Kolo, Sini, Abol"
    ],
    correctAnswer: "Abol, Tona, Baraka",
    explanation: "Paragraph 4 explicitly names the three rounds of brewing: 'Abol', 'Tona', and 'Baraka'."
  },
  {
    id: "eng_q7",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "In the context of paragraph 4, the term 'egalitarian' implies that the ceremony:",
    options: [
      "Is only conducted by high-ranking political officials",
      "Provides a space where all participants are treated as social equals",
      "Is restricted entirely to immediate family members",
      "Is designed to generate commercial profit for the host"
    ],
    correctAnswer: "Provides a space where all participants are treated as social equals",
    explanation: "'Egalitarian' means promoting or relating to the belief in equal rights and opportunities for all people."
  },
  {
    id: "eng_q8",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "What items are traditionally served alongside the brewed coffee during a Buna ceremony?",
    options: [
      "Meat stews and cooked vegetables",
      "Traditional snacks like popcorn, Kolo, or bread",
      "Sweet tropical fruits and cold milk",
      "Unroasted green coffee beans and sugar cane"
    ],
    correctAnswer: "Traditional snacks like popcorn, Kolo, or bread",
    explanation: "Paragraph 3 lists 'popcorn, roasted barley (\"Kolo\"), or home-baked bread' as traditional foods served alongside."
  },
  {
    id: "eng_q9",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "We can infer from the passage that the Buna ceremony is considered a slow process because:",
    options: [
      "The wood and charcoal used take hours to ignite",
      "The host must wash, roast, grind, and brew the coffee across three separate rounds in front of guests",
      "It is deliberately delayed to allow business transactions to finish",
      "Traditional earthenware pots heat water slower than metal pots"
    ],
    correctAnswer: "The host must wash, roast, grind, and brew the coffee across three separate rounds in front of guests",
    explanation: "The passage notes the sequence of washing, roasting, crushing, and brewing through three progressive rounds (Abol, Tona, Baraka), making it a deliberate, unhurried social ritual."
  },
  {
    id: "eng_q10",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage One carefully and answer questions 1 to 10 based on the facts stated or implied.",
    passageTitle: "Passage One: The Ethiopian Coffee Ceremony",
    passageText: passage1,
    question: "Which of the following acts as the best title for Passage One?",
    options: [
      "Modern Coffee Export Techniques in East Africa",
      "The Earthenware Manufacturing Process of the Jebena",
      "The Buna Ritual: An Essential Pillar of Ethiopian Social Life",
      "How to Design a Traditional Habesha Kemis"
    ],
    correctAnswer: "The Buna Ritual: An Essential Pillar of Ethiopian Social Life",
    explanation: "The passage focuses on the cultural, social, and detailed ritual steps of the coffee ceremony in Ethiopia, making this the most comprehensive title."
  },
  {
    id: "eng_q11",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "What biological specialization uniquely distinguishes the hunting habit of the Ethiopian Wolf from other wolves?",
    options: [
      "They hunt in coordinated packs to bring down large cattle.",
      "They are solitary hunters specialized in catching afroalpine rodents.",
      "They rely on hunting migratory birds in the lowland areas.",
      "They are nocturnal scavengers feeding on dead forest animals."
    ],
    correctAnswer: "They are solitary hunters specialized in catching afroalpine rodents.",
    explanation: "Paragraph 1 contrasts them with other wolves: 'Unlike most... which hunt in highly structured packs... the Ethiopian Wolf is a solitary, highly specialized hunter of small afroalpine rodents.'"
  },
  {
    id: "eng_q12",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "Which two geographical areas in Ethiopia are noted as the primary remaining habitats of this species?",
    options: [
      "The Rift Valley and Awash National Park",
      "The Bale Mountains and Semien Mountains National Park",
      "The lowlands of Harar and Gondar",
      "The tropical rainforests of Kaffa and Jimma"
    ],
    correctAnswer: "The Bale Mountains and Semien Mountains National Park",
    explanation: "Paragraph 1 states they are 'primarily found in the Bale Mountains and the Semien Mountains National Park.'"
  },
  {
    id: "eng_q13",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "How has high-altitude agricultural expansion directly impacted the wolf populations?",
    options: [
      "It has introduced new competitors like wild dogs into their territory.",
      "It has caused severe habitat fragmentation, isolating wolves into disconnected pockets of land.",
      "It has directly poisoned the water sources in the high mountains.",
      "It has changed the temperature of the mountains, preventing wolf reproduction."
    ],
    correctAnswer: "It has caused severe habitat fragmentation, isolating wolves into disconnected pockets of land.",
    explanation: "Paragraph 2 states: 'The expansion of high-altitude agriculture and sheep grazing has led to severe habitat fragmentation, isolating the remaining wolves into disjointed, vulnerable ecological islands.'"
  },
  {
    id: "eng_q14",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "In the context of the passage, what does the term 'anthropogenic pressures' mean?",
    options: [
      "Pressures resulting from global atmospheric pressure variations",
      "Changes and stresses caused directly by human activities",
      "Natural biological cycles of predators and prey",
      "The physical pressure of soil erosion in high mountains"
    ],
    correctAnswer: "Changes and stresses caused directly by human activities",
    explanation: "'Anthropogenic' means originating in human activity or caused by human influence."
  },
  {
    id: "eng_q15",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "Why is genetic hybridization with domestic dogs considered a major threat to the Ethiopian Wolf?",
    options: [
      "It makes the offspring much larger and harder to feed.",
      "It dilutes the genetic purity of this ancient, adapted canid lineage.",
      "It prevents the wolves from successfully hunting rodent species.",
      "It makes the wolves highly afraid of human settlements."
    ],
    correctAnswer: "It dilutes the genetic purity of this ancient, adapted canid lineage.",
    explanation: "Paragraph 3 notes: 'hybridization with domestic dogs threatens to dilute the genetic purity of this ancient canid lineage...'"
  },
  {
    id: "eng_q16",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "Which of the following viruses are highlighted as major threats to the survival of wolf packs?",
    options: [
      "Influenza and Malaria",
      "Rabies and canine distemper",
      "Foot-and-mouth disease",
      "Bovine tuberculosis"
    ],
    correctAnswer: "Rabies and canine distemper",
    explanation: "Paragraph 3 explicitly mentions 'rabies and canine distemper' as devastating viral pathogens."
  },
  {
    id: "eng_q17",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "What conservation initiative has been used by the EWCP to prevent the spread of rabies to the wild wolves?",
    options: [
      "Building concrete walls around national park borders",
      "Creating immune barriers by vaccinating domestic dogs in surrounding communities",
      "Relocating the wild rodent populations to other regions",
      "Eliminating all domestic dogs in the country entirely"
    ],
    correctAnswer: "Creating immune barriers by vaccinating domestic dogs in surrounding communities",
    explanation: "Paragraph 4 explains that 'vaccination campaigns for domestic dogs surrounding the parks have successfully created protective immune barriers...'"
  },
  {
    id: "eng_q18",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "How does protecting the Ethiopian Wolf directly benefit local agricultural farmers?",
    options: [
      "The wolves guard the farmers' sheep from other predators.",
      "The wolves act as apex predators that regulate crop-damaging rodent populations.",
      "The wolves provide farmers with alternative meat sources.",
      "The wolves' presence increases the rainfall in high-altitude slopes."
    ],
    correctAnswer: "The wolves act as apex predators that regulate crop-damaging rodent populations.",
    explanation: "The last sentence mentions: 'protecting the wolves—as apex predators that regulate crop-damaging rodent populations—naturally benefits their own agricultural productivity.'"
  },
  {
    id: "eng_q19",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "Based on the passage, we can conclude that the long-term survival of the Ethiopian Wolf depends on:",
    options: [
      "Increasing human agricultural expansion into the Bale Mountains",
      "A balanced approach combining scientific disease prevention and local community collaboration",
      "Developing large-scale commercial zoos in major cities",
      "Eliminating rodent populations to protect sheep grazing lands"
    ],
    correctAnswer: "A balanced approach combining scientific disease prevention and local community collaboration",
    explanation: "Paragraph 4 summarizes that the EWCP uses a 'multi-faceted approach combining scientific intervention and community integration' for sustainable conservation."
  },
  {
    id: "eng_q20",
    sectionTitle: "Section I: Reading Comprehension",
    sectionInstruction: "Directions: Read Passage Two carefully and answer questions 11 to 20 based on the facts stated or implied.",
    passageTitle: "Passage Two: Conservation of the Semien Fox",
    passageText: passage2,
    question: "The word 'precariously' in paragraph 1 is closest in meaning to:",
    options: [
      "Safely and comfortably",
      "Dangerously and insecurely",
      "Secretly and quietly",
      "Permanently and strongly"
    ],
    correctAnswer: "Dangerously and insecurely",
    explanation: "'Precariously' means in a way that is not securely in position and is likely to fall or collapse; dangerously."
  },

  // --- SECTION II: GRAMMAR (21 - 55) ---
  {
    id: "eng_q21",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "If the government ________ the highway project earlier, the economic growth of the region would have improved significantly.",
    options: ["funds", "funded", "had funded", "would fund"],
    correctAnswer: "had funded",
    explanation: "This is a Third Conditional sentence. The past perfect ('had funded') is required in the 'if' clause."
  },
  {
    id: "eng_q22",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "Either the director or the technicians ________ expected to deliver the final technical report by tomorrow morning.",
    options: ["is", "are", "was", "has been"],
    correctAnswer: "are",
    explanation: "Under the proximity rule, the verb agrees with the closer plural subject 'technicians'."
  },
  {
    id: "eng_q23",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "Scarcely ________ completed the task when the supervisor requested another progress update.",
    options: ["we had", "had we", "did we", "we did"],
    correctAnswer: "had we",
    explanation: "Adverbial inversion with 'scarcely' requires the auxiliary verb 'had' to precede the subject."
  },
  {
    id: "eng_q24",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "He is a brilliant structural engineer ________ innovative designs have won international recognition.",
    options: ["who", "whom", "whose", "which"],
    correctAnswer: "whose",
    explanation: "'Whose' is the correct relative possessive pronoun referring to his designs."
  },
  {
    id: "eng_q25",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "By the end of this academic year, all the candidates ________ their intensive preparation courses.",
    options: ["will complete", "will have completed", "are completing", "complete"],
    correctAnswer: "will have completed",
    explanation: "The future perfect ('will have completed') is used to express an action completed before a future time limit."
  },
  {
    id: "eng_q26",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "I would rather you ________ submit the financial budget before the board meeting begins.",
    options: ["don't", "didn't", "won't", "not"],
    correctAnswer: "didn't",
    explanation: "'Would rather' followed by a subject takes the past simple ('didn't') to express present or future preference."
  },
  {
    id: "eng_q27",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The newly constructed laboratory ________ by the ministry officials early next week.",
    options: ["will inspect", "will be inspected", "is inspecting", "has inspected"],
    correctAnswer: "will be inspected",
    explanation: "Passive voice ('will be inspected') is required as the laboratory is the object of the action."
  },
  {
    id: "eng_q28",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The runners were exhausted because they ________ on the rough track for over two hours.",
    options: ["ran", "were running", "had been running", "have run"],
    correctAnswer: "had been running",
    explanation: "The past perfect continuous ('had been running') emphasizes the duration of a past activity causing a past result."
  },
  {
    id: "eng_q29",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "I stopped ________ the technical manual because my eyes were strained from the poor lighting.",
    options: ["read", "to read", "reading", "to reading"],
    correctAnswer: "reading",
    explanation: "'Stop + gerund' ('reading') means to cease or discontinue the action."
  },
  {
    id: "eng_q30",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "She performs her duties exceptionally well, ________?",
    options: ["isn't she", "doesn't she", "does she", "wasn't he"],
    correctAnswer: "doesn't she",
    explanation: "The positive present simple verb 'performs' requires a negative tag using 'doesn't'."
  },
  {
    id: "eng_q31",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The coordinator suggested ________ a new committee to investigate the community complaints.",
    options: ["to form", "forming", "we must form", "to forming"],
    correctAnswer: "forming",
    explanation: "The verb 'suggest' takes a gerund ('forming') when followed directly by a verb."
  },
  {
    id: "eng_q32",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "I wish I ________ my medical records to the clinic during my first visit last month.",
    options: ["bring", "brought", "had brought", "have brought"],
    correctAnswer: "had brought",
    explanation: "The past perfect ('had brought') is used to express regret about past actions."
  },
  {
    id: "eng_q33",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The street was covered in mud this morning. It ________ rained heavily last night.",
    options: ["must have", "should have", "can't have", "ought to"],
    correctAnswer: "must have",
    explanation: "'Must have + past participle' is used to make a certain past logical deduction."
  },
  {
    id: "eng_q34",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "Candidates ________ not use any unauthorized electronic devices during the national exam.",
    options: ["must", "ought", "may", "need"],
    correctAnswer: "must",
    explanation: "'Must not' is used to express strict prohibition."
  },
  {
    id: "eng_q35",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The research team succeeded ________ developing a highly resilient strain of the crop.",
    options: ["at", "on", "in", "with"],
    correctAnswer: "in",
    explanation: "The verb 'succeed' takes the dependent preposition 'in' followed by a gerund."
  },
  {
    id: "eng_q36",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The director made all the department heads ________ the annual financial plan.",
    options: ["to revise", "revise", "revising", "revised"],
    correctAnswer: "revise",
    explanation: "The causative verb 'make' is followed by a bare infinitive ('revise') in the active voice."
  },
  {
    id: "eng_q37",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "If she had taken the early flight, she ________ the afternoon opening ceremony in Hawassa.",
    options: ["won't miss", "wouldn't miss", "wouldn't have missed", "hasn't missed"],
    correctAnswer: "wouldn't have missed",
    explanation: "Third conditional form requires 'would not have + past participle'."
  },
  {
    id: "eng_q38",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "I am fully accustomed ________ with diverse academic teams from different cultures.",
    options: ["to working", "to work", "work", "working"],
    correctAnswer: "to working",
    explanation: "'Accustomed to' takes a gerund ('working') because 'to' functions as a preposition."
  },
  {
    id: "eng_q39",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The computer program ________ you installed yesterday contains a highly critical security bug.",
    options: ["whom", "which", "whose", "who"],
    correctAnswer: "which",
    explanation: "The relative pronoun 'which' is used to refer to inanimate objects ('the computer program')."
  },
  {
    id: "eng_q40",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "She completed the laboratory calculations ________ her assistants were cleaning the equipment.",
    options: ["during", "while", "since", "until"],
    correctAnswer: "while",
    explanation: "'While' is a conjunction used to introduce a clause containing a verb."
  },
  {
    id: "eng_q41",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The more complex the math problem became, ________ frustrated the students got.",
    options: ["the more", "more", "most", "the most"],
    correctAnswer: "the more",
    explanation: "Double comparative structure: 'the + comparative, the + comparative'."
  },
  {
    id: "eng_q42",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "Unless you ________ a valid admission card, you will not be allowed inside the hall.",
    options: ["produce", "don't produce", "will produce", "produced"],
    correctAnswer: "produce",
    explanation: "'Unless' is equivalent to 'if not', requiring a positive verb form."
  },
  {
    id: "eng_q43",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "This is the research facility ________ the vaccine was originally synthesized.",
    options: ["which", "where", "whom", "whose"],
    correctAnswer: "where",
    explanation: "The relative adverb 'where' is used to denote location ('facility')."
  },
  {
    id: "eng_q44",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "By the time we reached the terminal, the bus to Bahir Dar ________.",
    options: ["departed", "had already departed", "already departed", "has already departed"],
    correctAnswer: "had already departed",
    explanation: "The past perfect ('had already departed') is used for an action completed before a past time point."
  },
  {
    id: "eng_q45",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "She is highly proficient ________ managing complex data structures and algorithms.",
    options: ["at", "on", "in", "with"],
    correctAnswer: "in",
    explanation: "The adjective 'proficient' is typically followed by the preposition 'in' or 'at'."
  },
  {
    id: "eng_q46",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "You ________ have informed us about the postponement; we wasted a whole journey.",
    options: ["must", "should", "could", "may"],
    correctAnswer: "should",
    explanation: "'Should have + past participle' expresses an unfulfilled past duty."
  },
  {
    id: "eng_q47",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "Neither of the proposed options ________ feasible under the current budget limits.",
    options: ["are", "is", "were", "have been"],
    correctAnswer: "is",
    explanation: "'Neither' is grammatically singular and requires the singular verb 'is' in formal contexts."
  },
  {
    id: "eng_q48",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The project coordinator decided to ________ down the older server to save power.",
    options: ["shut", "run", "make", "take"],
    correctAnswer: "shut",
    explanation: "The phrasal verb 'shut down' means to close or turn off a machine or system."
  },
  {
    id: "eng_q49",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The suspect vehemently denied ________ any role in the cyber attack.",
    options: ["to play", "playing", "played", "to playing"],
    correctAnswer: "playing",
    explanation: "The verb 'deny' is followed by a gerund ('playing')."
  },
  {
    id: "eng_q50",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "She asked me where ________ during my research field trip.",
    options: ["did I stay", "I stayed", "had I stayed", "I was stayed"],
    correctAnswer: "I stayed",
    explanation: "Reported questions use standard declarative word-order ('I stayed')."
  },
  {
    id: "eng_q51",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "I cannot buy this textbook because I have ________ money left in my account.",
    options: ["too little", "too few", "a lot", "plenty"],
    correctAnswer: "too little",
    explanation: "'Money' is uncountable, requiring 'too little'."
  },
  {
    id: "eng_q52",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "We completed the physical test ________ the extreme heat of the afternoon.",
    options: ["despite", "although", "but", "though"],
    correctAnswer: "despite",
    explanation: "'Despite' is a preposition and takes a noun phrase ('the extreme heat')."
  },
  {
    id: "eng_q53",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The engineering team looks forward ________ the modern water plant next month.",
    options: ["to build", "building", "to building", "build"],
    correctAnswer: "to building",
    explanation: "'Look forward to' takes a gerund ('building') as 'to' is a preposition."
  },
  {
    id: "eng_q54",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "It was ________ difficult test that many candidates failed to complete it on time.",
    options: ["so", "such", "such a", "very"],
    correctAnswer: "such a",
    explanation: "The structure 'such a + adjective + singular noun' ('such a difficult test') is correct."
  },
  {
    id: "eng_q55",
    sectionTitle: "Section II: Grammar",
    sectionInstruction: "Directions: Choose the option that best completes each sentence grammatically.",
    question: "The high school library was built ________ financial support from the diaspora.",
    options: ["by", "through", "with", "from"],
    correctAnswer: "with",
    explanation: "'With' is used to show instrument or accompaniment of support."
  },

  // --- SECTION III: VOCABULARY (56 - 80) ---
  {
    id: "eng_q56",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The supervisor gave **explicit** guidelines that prevented any confusion during the work.",
    options: ["Vague", "Clear and direct", "Lengthy", "Complicated"],
    correctAnswer: "Clear and direct",
    explanation: "'Explicit' means stated clearly and in detail, leaving no room for confusion."
  },
  {
    id: "eng_q57",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The government took measures to **alleviate** the rising fuel prices.",
    options: ["Increase", "Reduce", "Diagnose", "Ignore"],
    correctAnswer: "Reduce",
    explanation: "'Alleviate' means to make a problem or pain less severe."
  },
  {
    id: "eng_q58",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The team's assistance was **invaluable** to the successful rescue operation.",
    options: ["Worthless", "Extremely useful", "Unimportant", "Expensive"],
    correctAnswer: "Extremely useful",
    explanation: "'Invaluable' means extremely useful; indispensable."
  },
  {
    id: "eng_q59",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The old cliff path was highly **precarious** during the rainy season.",
    options: ["Strong", "Unstable", "Beautiful", "High"],
    correctAnswer: "Unstable",
    explanation: "'Precarious' means not securely held, dangerous, or unstable."
  },
  {
    id: "eng_q60",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "Her **astute** observations helped the team bypass several programming errors.",
    options: ["Slow", "Shrewd", "Careless", "Dishonest"],
    correctAnswer: "Shrewd",
    explanation: "'Astute' means having an ability to accurately assess situations; sharp-minded or shrewd."
  },
  {
    id: "eng_q61",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The political relations began to **deteriorate** after the borders were closed.",
    options: ["Improve", "Worsen", "Stabilize", "Fluctuate"],
    correctAnswer: "Worsen",
    explanation: "'Deteriorate' means to become progressively worse."
  },
  {
    id: "eng_q62",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "He is recognized for his **altruistic** efforts to build rural schools.",
    options: ["Selfish", "Generous", "Arrogant", "Hostile"],
    correctAnswer: "Generous",
    explanation: "'Altruistic' means showing selfless concern for the well-being of others."
  },
  {
    id: "eng_q63",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The manual provided **lucid** steps for assembling the complex device.",
    options: ["Confusing", "Clear", "Doubtful", "Boring"],
    correctAnswer: "Clear",
    explanation: "'Lucid' means easy to understand; clear."
  },
  {
    id: "eng_q64",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The management decided to **curtail** unnecessary travel expenses.",
    options: ["Increase", "Reduce", "Postpone", "Evaluate"],
    correctAnswer: "Reduce",
    explanation: "'Curtail' means to reduce in extent or quantity; restrict."
  },
  {
    id: "eng_q65",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The committee reached a **unanimous** agreement on the new guidelines.",
    options: ["Divided", "Fully agreed", "Quick", "Difficult"],
    correctAnswer: "Fully agreed",
    explanation: "'Unanimous' means a decision or opinion held by everyone involved."
  },
  {
    id: "eng_q66",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "A **diligent** researcher always double-checks their source material.",
    options: ["Lazy", "Hardworking", "Careless", "Clever"],
    correctAnswer: "Hardworking",
    explanation: "'Diligent' means showing steady and earnest care in duties; hardworking."
  },
  {
    id: "eng_q67",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The project team gathered **empirical** data over six months of experiments.",
    options: ["Theoretical", "Observed", "Doubtful", "Incomplete"],
    correctAnswer: "Observed",
    explanation: "'Empirical' means based on observation or experience rather than theory."
  },
  {
    id: "eng_q68",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The loud sound caused a **momentary** panic inside the library.",
    options: ["Permanent", "Brief", "Significant", "Annoying"],
    correctAnswer: "Brief",
    explanation: "'Momentary' means lasting for a very short duration; brief."
  },
  {
    id: "eng_q69",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The dictator made several **arbitrary** arrests of peaceful citizens.",
    options: ["Fair", "Random", "Legal", "Expected"],
    correctAnswer: "Random",
    explanation: "'Arbitrary' means based on random choice or whim rather than reason."
  },
  {
    id: "eng_q70",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The local economy is highly **resilient** to global trade shocks.",
    options: ["Weak", "Strong", "Hopeful", "Fearful"],
    correctAnswer: "Strong",
    explanation: "'Resilient' means able to withstand or recover quickly from difficult conditions."
  },
  {
    id: "eng_q71",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The structural pillars remained **intact** after the strong earthquake.",
    options: ["Broken", "Undamaged", "Hidden", "Rebuilt"],
    correctAnswer: "Undamaged",
    explanation: "'Intact' means not damaged; remaining complete and whole."
  },
  {
    id: "eng_q72",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The institution's policy is designed to **foster** young scientific talents.",
    options: ["Stop", "Encourage", "Control", "Evaluate"],
    correctAnswer: "Encourage",
    explanation: "'Foster' means to encourage, promote, or nurture development."
  },
  {
    id: "eng_q73",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The executive provided a **concise** summary of the annual performance.",
    options: ["Long", "Short and clear", "Boring", "Confusing"],
    correctAnswer: "Short and clear",
    explanation: "'Concise' means brief but comprehensive; clear and succinct."
  },
  {
    id: "eng_q74",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The sudden tax increases had an **adverse** effect on small retail stores.",
    options: ["Positive", "Negative", "Unimportant", "Temporary"],
    correctAnswer: "Negative",
    explanation: "'Adverse' means preventing success or development; harmful or unfavorable."
  },
  {
    id: "eng_q75",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "They built a new medical center in a **remote** rural area.",
    options: ["Modern", "Distant", "Beautiful", "Crowded"],
    correctAnswer: "Distant",
    explanation: "'Remote' means far away from main population centers; distant."
  },
  {
    id: "eng_q76",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The politician tried to **evade** directly answering the corruption questions.",
    options: ["Answer", "Avoid", "Ignore", "Welcome"],
    correctAnswer: "Avoid",
    explanation: "'Evade' means to escape or avoid, especially by cleverness."
  },
  {
    id: "eng_q77",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The contract contained several **ambiguous** terms that caused disputes.",
    options: ["Clear", "Unclear", "Illegal", "Short"],
    correctAnswer: "Unclear",
    explanation: "'Ambiguous' means open to more than one interpretation; unclear."
  },
  {
    id: "eng_q78",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "He is a prominent **advocate** of human rights and democracy.",
    options: ["Opponent", "Supporter", "Expert", "User"],
    correctAnswer: "Supporter",
    explanation: "'Advocate' means a person who publicly supports or recommends a cause."
  },
  {
    id: "eng_q79",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The research team received **immense** financial support from the university.",
    options: ["Small", "Huge", "Temporary", "Expected"],
    correctAnswer: "Huge",
    explanation: "'Immense' means extremely large or great."
  },
  {
    id: "eng_q80",
    sectionTitle: "Section III: Vocabulary",
    sectionInstruction: "Directions: Choose the word that is closest in meaning to the bold word based on the context.",
    question: "The courts decided to **liquidate** all assets belonging to the bank.",
    options: ["Sell off", "Increase", "Protect", "Evaluate"],
    correctAnswer: "Sell off",
    explanation: "'Liquidate' means to convert assets into cash, typically by selling them."
  },

  // --- SECTION IV: SENTENCE COMPREHENSION & COHERENCE (81 - 90) ---
  {
    id: "eng_q81",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'Hardly had the teacher entered the class when the fire alarm rang.' What does this mean?",
    options: [
      "The fire alarm rang before the teacher entered.",
      "The fire alarm rang immediately after the teacher entered.",
      "The teacher entered long after the fire alarm rang.",
      "The teacher did not enter because of the fire alarm."
    ],
    correctAnswer: "The fire alarm rang immediately after the teacher entered.",
    explanation: "'Hardly... when' expresses that one event happened immediately after another."
  },
  {
    id: "eng_q82",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'If he had taken the medicine, he would be feeling much better now.' What is the real situation?",
    options: [
      "He took the medicine and is feeling better.",
      "He did not take the medicine, but he is feeling better.",
      "He did not take the medicine, so he is not feeling better now.",
      "He is taking the medicine and will feel better soon."
    ],
    correctAnswer: "He did not take the medicine, so he is not feeling better now.",
    explanation: "This mixed conditional relates a past unfulfilled condition to its present negative reality."
  },
  {
    id: "eng_q83",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'The project succeeded in spite of the poor management.' What is the main message?",
    options: [
      "The project failed due to poor management.",
      "The project succeeded because they had good management.",
      "The poor management did not prevent the project from succeeding.",
      "They had to replace the management to make the project succeed."
    ],
    correctAnswer: "The poor management did not prevent the project from succeeding.",
    explanation: "'In spite of' shows that the obstacle (poor management) did not prevent the positive result."
  },
  {
    id: "eng_q84",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'Rarely do we witness such professional integrity among modern politicians.' What does this mean?",
    options: [
      "We witness professional integrity very often.",
      "We have never witnessed professional integrity.",
      "We seldom witness professional integrity among modern politicians.",
      "Professional integrity is starting to increase among politicians."
    ],
    correctAnswer: "We seldom witness professional integrity among modern politicians.",
    explanation: "'Rarely' is a frequency adverb meaning seldom or infrequently."
  },
  {
    id: "eng_q85",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'His explanation of the physics theory was anything but simple.' What does this mean?",
    options: [
      "His explanation was very simple.",
      "His explanation was highly complex.",
      "He did not explain the physics theory.",
      "He explained several theories at once."
    ],
    correctAnswer: "His explanation was highly complex.",
    explanation: "'Anything but' means the complete opposite of the adjective that follows it."
  },
  {
    id: "eng_q86",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'You cannot gain access to the secure server unless you use a VPN.' What does this mean?",
    options: [
      "You can access the server without a VPN.",
      "You must use a VPN to access the secure server.",
      "Using a VPN is optional for accessing the server.",
      "The VPN can only be used outside the server."
    ],
    correctAnswer: "You must use a VPN to access the secure server.",
    explanation: "'Unless' sets up a mandatory negative condition (if you don't use a VPN, you can't access it)."
  },
  {
    id: "eng_q87",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'She stopped to take some photos on her way to the national park.' What does this mean?",
    options: [
      "She did not take any photos on her way.",
      "She paused her journey to take some photos.",
      "She stopped taking photos because she reached the park.",
      "She took photos before her journey started."
    ],
    correctAnswer: "She paused her journey to take some photos.",
    explanation: "'Stop + infinitive' indicates pausing an action to do another."
  },
  {
    id: "eng_q88",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'The laboratory lift is out of order.' What is the status of the lift?",
    options: [
      "It is placed in the wrong room.",
      "It is not working properly.",
      "It is ready to be inspected.",
      "It is highly secure."
    ],
    correctAnswer: "It is not working properly.",
    explanation: "'Out of order' is an idiomatic phrase meaning broken or malfunctioning."
  },
  {
    id: "eng_q89",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'The lecture was so technical that I couldn't make out what the professor meant.' What was the issue?",
    options: [
      "I did not hear the professor's voice.",
      "I could not understand the professor's explanation.",
      "I did not like the topic of the lecture.",
      "I was distracted by other students."
    ],
    correctAnswer: "I could not understand the professor's explanation.",
    explanation: "'Make out' is a phrasal verb meaning to understand or discern."
  },
  {
    id: "eng_q90",
    sectionTitle: "Section IV: Sentence Comprehension & Coherence",
    sectionInstruction: "Directions: Choose the option that best explains the meaning of the given sentence.",
    question: "'Despite her technical skills, she failed to secure the programming job.' What is the real situation?",
    options: [
      "She was hired because of her technical skills.",
      "She was not hired despite having the necessary technical skills.",
      "She did not apply because she lacked technical skills.",
      "She was hired but resigned later."
    ],
    correctAnswer: "She was not hired despite having the necessary technical skills.",
    explanation: "'Despite' indicates that the obstacle or contrasting fact did not lead to the expected outcome."
  },

  // --- SECTION V: PARAGRAPH ORDERING (91 - 100) ---
  {
    id: "eng_q91",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. This water is then stored in clean underground tanks.\n2. Rainwater harvesting is an ancient ecological method.\n3. It involves collecting run-off water from roof surfaces.\n4. Later, it can be used for agricultural purposes during dry seasons.",
    options: ["2, 3, 1, 4", "3, 1, 4, 2", "2, 1, 3, 4", "3, 2, 1, 4"],
    correctAnswer: "2, 3, 1, 4",
    explanation: "Sentence 2 introduces the topic, 3 defines it, 1 explains the immediate action, and 4 explains its long-term utility."
  },
  {
    id: "eng_q92",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. Therefore, setting strict limits on daily screen time is highly recommended.\n2. However, excessive usage can cause severe eye strain and sleep deprivation.\n3. Modern tablets offer a massive gateway to digital learning.\n4. This balanced approach protects students' physiological health.",
    options: ["3, 2, 1, 4", "2, 3, 1, 4", "3, 1, 2, 4", "1, 4, 3, 2"],
    correctAnswer: "3, 2, 1, 4",
    explanation: "3 states the benefit, 2 presents the contrast ('However'), 1 recommends a solution ('Therefore'), and 4 describes the benefit of the solution."
  },
  {
    id: "eng_q93",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. Once inside, they are categorized into distinct recycling lanes.\n2. Collecting raw plastic waste is the first stage in recycling.\n3. Finally, they are melted and molded into new recycled items.\n4. These collected materials are then transported to processing plants.",
    options: ["2, 4, 1, 3", "4, 1, 3, 2", "2, 1, 4, 3", "4, 2, 1, 3"],
    correctAnswer: "2, 4, 1, 3",
    explanation: "2 starts the process, 4 explains the transport, 1 explains the sorting, and 3 represents the final output ('Finally')."
  },
  {
    id: "eng_q94",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. These plant cells contain chloroplasts, which capture solar energy.\n2. Photosynthesis is a complex metabolic process occurring in green plants.\n3. This chemical energy is used to synthesize simple sugars from CO2.\n4. Consequently, gaseous oxygen is released into the atmosphere as a byproduct.",
    options: ["2, 1, 3, 4", "1, 2, 3, 4", "2, 3, 1, 4", "3, 1, 2, 4"],
    correctAnswer: "2, 1, 3, 4",
    explanation: "2 introduces the process, 1 identifies the cell structures involved, 3 explains the chemical synthesis step, and 4 states the byproduct consequence."
  },
  {
    id: "eng_q95",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. Later, they developed writing systems to keep permanent records of trade.\n2. Ancient tribes originally relied on oral communication to pass down lore.\n3. This step eventually paved the way for the invention of printed books.\n4. Over time, these records became too vast to remember accurately.",
    options: ["2, 4, 1, 3", "2, 1, 4, 3", "4, 1, 3, 2", "1, 2, 4, 3"],
    correctAnswer: "2, 4, 1, 3",
    explanation: "2 introduces the historical baseline, 4 introduces the challenge over time, 1 shows the solution, and 3 links it to modern printing."
  },
  {
    id: "eng_q96",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. Consequently, nearby rivers and lakes are contaminated with toxic chemicals.\n2. Liquid waste is regularly discharged by several processing factories.\n3. This contamination threatens the survival of local aquatic populations.\n4. Therefore, strict industrial regulations must be enforced immediately.",
    options: ["2, 1, 3, 4", "1, 2, 3, 4", "2, 3, 1, 4", "3, 1, 2, 4"],
    correctAnswer: "2, 1, 3, 4",
    explanation: "2 states the action, 1 states the direct consequence ('Consequently'), 3 explains the resulting environmental threat, and 4 calls for regulatory action."
  },
  {
    id: "eng_q97",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. He first reviews the historical medical reports of the patient.\n2. An expert surgeon always follows a systematic protocol before an operation.\n3. Following this, he coordinates with the anesthesiologist for safety checks.\n4. Only after these vital checks are complete does he enter the surgical suite.",
    options: ["2, 1, 3, 4", "1, 2, 3, 4", "2, 3, 1, 4", "3, 1, 2, 4"],
    correctAnswer: "2, 1, 3, 4",
    explanation: "2 introduces the protocol, 1 states the first step, 3 details the follow-up coordination, and 4 states the final room entry."
  },
  {
    id: "eng_q98",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. This massive geological feature divides the country from north to south.\n2. Ethiopia is home to the majestic Great Rift Valley.\n3. It is clearly visible from space as a massive, deep geological fault.\n4. Additionally, it hosts several unique alkaline lakes and national parks.",
    options: ["2, 1, 3, 4", "2, 3, 1, 4", "1, 2, 3, 4", "3, 1, 2, 4"],
    correctAnswer: "2, 1, 3, 4",
    explanation: "2 introduces the feature, 1 details its path across the country, 3 explains its visibility, and 4 lists the natural reserves inside it."
  },
  {
    id: "eng_q99",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. Once dried, they are processed to extract the precious seeds.\n2. Farmers carefully harvest the mature red coffee cherries during the season.\n3. These extracted seeds are then roasted to produce traditional beverages.\n4. The harvested cherries are immediately spread out on raised beds to sun-dry.",
    options: ["2, 4, 1, 3", "2, 1, 4, 3", "4, 2, 1, 3", "1, 4, 2, 3"],
    correctAnswer: "2, 4, 1, 3",
    explanation: "2 begins with harvesting, 4 moves to drying, 1 is the extraction processing, and 3 is the final roasting step."
  },
  {
    id: "eng_q100",
    sectionTitle: "Section V: Paragraph Ordering",
    sectionInstruction: "Directions: Choose the most logical sequence of the given sentences to form a coherent paragraph.",
    question: "Rearrange the following sentences:\n1. They first analyze global atmospheric data gathered by modern satellites.\n2. Meteorological scientists follow specific protocols to forecast the weather.\n3. This analyzed data is then processed in computers to run simulation models.\n4. Finally, they issue early warnings to the public to prevent disasters.",
    options: ["2, 1, 3, 4", "1, 2, 3, 4", "2, 3, 1, 4", "3, 1, 2, 4"],
    correctAnswer: "2, 1, 3, 4",
    explanation: "2 introduces the scientific system, 1 states the data analysis first step, 3 details simulation computing, and 4 states the final warning output."
  }
];