// src/data/mockQuestions.js
import { biologyQuestions } from './subjects/biology';
import { englishQuestions } from './subjects/english';
import { chemistryQuestions } from './subjects/chemistry';
import { physicsQuestions } from './subjects/physics';
import { mathQuestions } from './subjects/math';
import { satQuestions } from './subjects/sat';

export const mockExams = {
  English: englishQuestions,
  Mathematics: mathQuestions,
  Chemistry: chemistryQuestions,
  Biology: biologyQuestions,
  Physics: physicsQuestions,
  SAT: satQuestions
};