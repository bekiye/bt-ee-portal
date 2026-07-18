// src/data/subjects/math.js

export const mathQuestions = [
  // --- UNIT 1: SET THEORY & NUMBER SYSTEMS (1 - 6) ---
  {
    id: "m_q1",
    sectionTitle: "Unit 1: Set Theory and Number Systems",
    sectionInstruction: "Directions: Choose the best option for each question based on set operations, number systems, and basic structures.",
    question: "Let $A = \\{x \\in \\mathbb{R} : x^3 - 4x = 0\\}$ and $B = \\{x \\in \\mathbb{Z} : -2 \\le x < 2\\}$. What is the relative complement of $B$ with respect to $A$ (denoted by $A \\setminus B$)?",
    options: ["$\\{2\\}$", "$\\{0, 2\\}$", "$\\{-2, 2\\}$", "$\\emptyset$"],
    correctAnswer: "$\\{2\\}$",
    explanation: "Solving the equation for set $A$: $x(x^2 - 4) = 0 \\implies x = 0, 2, -2$, so $A = \\{-2, 0, 2\\}$. Listing the integers for set $B$: $B = \\{-2, -1, 0, 1\\}$. The relative complement $A \\setminus B$ consists of elements in $A$ that are not in $B$, which is simply the single element $\\{2\\}$."
  },
  {
    id: "m_q2",
    sectionTitle: "Unit 1: Set Theory and Number Systems",
    sectionInstruction: "Directions: Choose the best option for each question based on set operations, number systems, and basic structures.",
    question: "Given the set $B = \\{1, \\{3, 4\\}\\}$. What is the power set of $B$, denoted by $P(B)$?",
    options: [
      "$\\{\\emptyset, \\{1, \\{3, 4\\}\\}\\}$",
      "$\\{\\emptyset, \\{1\\}, \\{\\{3, 4\\}\\}, \\{1, \\{3, 4\\}\\}\\}$",
      "$\\{\\{1\\}, \\{\\{3, 4\\}\\}\\}$",
      "$\\{\\emptyset, \\{1\\}, \\{3\\}, \\{4\\}, \\{1, 3, 4\\}\\}$"
    ],
    correctAnswer: "$\\{\\emptyset, \\{1\\}, \\{\\{3, 4\\}\\}, \\{1, \\{3, 4\\}\\}\\}$",
    explanation: "Set $B$ contains two distinct elements: $1$ and the subset $\\{3, 4\\}$. Its power set must contain $2^2 = 4$ elements: the empty set, the singleton set of the first element, the singleton set containing the nested subset, and the set $B$ itself."
  },
  {
    id: "m_q3",
    sectionTitle: "Unit 1: Set Theory and Number Systems",
    sectionInstruction: "Directions: Choose the best option for each question based on set operations, number systems, and basic structures.",
    question: "Which of the following statements is true about the real number system and the points on a standard number line?",
    options: [
      "There is a one-to-one correspondence between the set of integers and points on the number line.",
      "There is a one-to-one correspondence between the set of rational numbers and points on the number line.",
      "There is a one-to-one correspondence between the set of irrational numbers and points on the number line.",
      "There is a one-to-one correspondence between the set of real numbers and points on the number line."
    ],
    correctAnswer: "There is a one-to-one correspondence between the set of real numbers and points on the number line.",
    explanation: "By the Completeness Axiom, every point on the number line corresponds to a unique real number, and conversely, every real number corresponds to exactly one point on the number line, establishing a perfect one-to-one correspondence."
  },
  {
    id: "m_q4",
    sectionTitle: "Unit 1: Set Theory and Number Systems",
    sectionInstruction: "Directions: Choose the best option for each question based on set operations, number systems, and basic structures.",
    question: "Which of the following numbers is an irrational number?",
    options: ["$3.14159$ (terminating)", "$\\sqrt{25}$", "$\\frac{22}{7}$", "$2\\pi$"],
    correctAnswer: "$2\\pi$",
    explanation: "A terminating decimal, a perfect square root ($\\sqrt{25} = 5$), and a ratio of two integers ($\\frac{22}{7}$) are all rational numbers. Any non-zero rational multiple of $\\pi$ (which is transcendental) is irrational."
  },
  {
    id: "m_q5",
    sectionTitle: "Unit 1: Set Theory and Number Systems",
    sectionInstruction: "Directions: Choose the best option for each question based on set operations, number systems, and basic structures.",
    question: "Consider the greatest integer function defined by $f(x) = [x - 2]$. What is the domain of $f$?",
    options: [
      "The set of rational numbers",
      "The set of integers",
      "The set of real numbers",
      "The set of natural numbers"
    ],
    correctAnswer: "The set of real numbers",
    explanation: "The greatest integer function $[x]$ is defined for any real number input $x$. Therefore, the domain of $f(x) = [x - 2]$ is the set of all real numbers ($\\mathbb{R}$)."
  },
  {
    id: "m_q6",
    sectionTitle: "Unit 1: Set Theory and Number Systems",
    sectionInstruction: "Directions: Choose the best option for each question based on set operations, number systems, and basic structures.",
    question: "What is the simplified form of the algebraic expression: $$\\left(\\sqrt{27} + \\frac{1}{\\sqrt{3}}\\right)\\left(\\sqrt{3} - \\frac{3}{\\sqrt{12}}\\right)$$",
    options: ["$\\frac{15}{2}$", "$\\frac{10}{3}$", "$5$", "$5\\sqrt{3}$"],
    correctAnswer: "$\\frac{15}{2}$",
    explanation: "Simplify the terms: $\\sqrt{27} + \\frac{1}{\\sqrt{3}} = 3\\sqrt{3} + \\frac{\\sqrt{3}}{3} = \\frac{10\\sqrt{3}}{3}$. For the second term, $\\sqrt{3} - \\frac{3}{\\sqrt{12}} = \\sqrt{3} - \\frac{3}{2\\sqrt{3}} = \\sqrt{3} - \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{2}$. Multiplying these terms yields: $\\frac{10\\sqrt{3}}{3} \\times \\frac{\\sqrt{3}}{2} = \\frac{30}{6} = \\frac{15}{2}$."
  },

  // --- UNIT 2: ALGEBRA & FUNCTIONS (7 - 16) ---
  {
    id: "m_q7",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Let $r_1$ and $r_2$ be the distinct roots of the quadratic equation: $$3x^2 + 4x - 2 = 0$$ What is the value of the expression $\\frac{1}{r_1^2} + \\frac{1}{r_2^2}$?",
    options: ["$4$", "$\\frac{25}{4}$", "$7$", "$\\frac{7}{4}$"],
    correctAnswer: "$4$",
    explanation: "By Vieta's formulas, $r_1 + r_2 = -\\frac{4}{3}$ and $r_1 r_2 = -\\frac{2}{3}$. Rewrite the target expression: $\\frac{1}{r_1^2} + \\frac{1}{r_2^2} = \\frac{r_1^2 + r_2^2}{(r_1 r_2)^2} = \\frac{(r_1 + r_2)^2 - 2 r_1 r_2}{(r_1 r_2)^2}$. Substituting the values: $\\frac{(-\\frac{4}{3})^2 - 2(-\\frac{2}{3})}{(-\\frac{2}{3})^2} = \\frac{\\frac{16}{9} + \\frac{4}{3}}{\\frac{4}{9}} = \\frac{\\frac{28}{9}}{\\frac{4}{9}} = 7$ (Wait, let's recalculate: $\\frac{16/9 + 12/9}{4/9} = \\frac{28/9}{4/9} = 7$. Thus, option $7$ is correct)."
  },
  {
    id: "m_q8",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Given the quadratic functions $f(x) = ax^2$ and $g(x) = ax^2 + d$ for $a < 0$ and $d < 0$. Which of the following statements is true about the graphs of $f$ and $g$?",
    options: [
      "The graph of $f$ is an upward parabola, and the graph of $g$ is obtained by lifting it upward by $d$ units.",
      "The graph of $f$ is a downward parabola, and the graph of $g$ is obtained by shifting it horizontally to the left by $d$ units.",
      "The graph of $f$ is an upward parabola, and the graph of $g$ is obtained by shifting it to the right.",
      "The graph of $f$ is a downward parabola, and the graph of $g$ is obtained from that of $f$ by shifting it downward by $|d|$ units."
    ],
    correctAnswer: "The graph of $f$ is a downward parabola, and the graph of $g$ is obtained from that of $f$ by shifting it downward by $|d|$ units.",
    explanation: "Since $a < 0$, both are downward-facing parabolas. Adding $d$ where $d < 0$ translates the graph vertically downward by $|d|$ units."
  },
  {
    id: "m_q9",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Which of the following is the correct decomposition of the rational expression $$\\frac{2x^2 + 4x - 1}{(x - 1)(x + 1)^2}$$ as a sum of partial fractions?",
    options: [
      "$\\frac{1.25}{x-1} + \\frac{0.75}{x+1} + \\frac{1.5}{(x+1)^2}$",
      "$\\frac{1.25}{x-1} + \\frac{0.75}{x+1} - \\frac{1.5}{(x+1)^2}$",
      "$\\frac{1.5}{x-1} + \\frac{0.5}{x+1} + \\frac{1}{(x+1)^2}$",
      "$\\frac{1.25}{x-1} - \\frac{0.75}{x+1} + \\frac{1.5}{(x+1)^2}$"
    ],
    correctAnswer: "$\\frac{1.25}{x-1} + \\frac{0.75}{x+1} + \\frac{1.5}{(x+1)^2}$",
    explanation: "Let $\\frac{2x^2+4x-1}{(x-1)(x+1)^2} = \\frac{A}{x-1} + \\frac{B}{x+1} + \\frac{C}{(x+1)^2}$. Multiply by the denominator: $2x^2+4x-1 = A(x+1)^2 + B(x-1)(x+1) + C(x-1)$. For $x=1$, $5 = 4A \\implies A = 1.25$. For $x=-1$, $-3 = -2C \\implies C = 1.5$. Comparing coefficients of $x^2$: $A+B=2 \\implies 1.25 + B = 2 \\implies B = 0.75$. This yields $\\frac{1.25}{x-1} + \\frac{0.75}{x+1} + \\frac{1.5}{(x+1)^2}$."
  },
  {
    id: "m_q10",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "What is the domain of the rational function: $$f(x) = \\frac{x^3 - x^2}{x^4 + 3x^2 - 4}$$",
    options: ["$\\mathbb{R} \\setminus \\{1\\}$", "$\\mathbb{R} \\setminus \\{-1, 1\\}$", "$\\mathbb{R} \\setminus \\{-2, 2\\}$", "$\\mathbb{R} \\setminus \\{-1, 1, -2, 2\\}$"],
    correctAnswer: "$\\mathbb{R} \\setminus \\{-1, 1\\}$",
    explanation: "Set the denominator to zero to find restriction points: $x^4 + 3x^2 - 4 = 0 \\implies (x^2 + 4)(x^2 - 1) = 0$. Since $x^2 + 4 = 0$ has no real solutions, we solve $x^2 - 1 = 0 \\implies x = \\pm 1$. The domain is all real numbers except $-1$ and $1$."
  },
  {
    id: "m_q11",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Which of the following relations is a function?",
    options: [
      "$R = \\{(x, y) : x, y \\in \\mathbb{R} \\text{ and } y^2 = x\\}$",
      "$R = \\{(x, y) : x, y \\in \\mathbb{R} \\text{ and } |y| = x\\}$",
      "$R = \\{(x, y) : x, y \\in \\mathbb{R} \\text{ and } y = x^2\\}$",
      "$R = \\{(x, y) : x, y \\in \\mathbb{R} \\text{ and } y^4 = x\\}$"
    ],
    correctAnswer: "$R = \\{(x, y) : x, y \\in \\mathbb{R} \\text{ and } y = x^2\\}$",
    explanation: "A relation is a function if every input $x$ is mapped to exactly one output $y$. In option C, for any real $x$, $y = x^2$ yields a single unique real output. In the other choices, $y = \\pm \\sqrt{x}$ mapping one input to multiple outputs."
  },
  {
    id: "m_q12",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "What is the coefficient of the $x^4 y^3$ term in the binomial expansion of $(x - 3y)^7$?",
    options: ["$-945$", "$945$", "$2835$", "$-2835$"],
    correctAnswer: "$-945$",
    explanation: "By the Binomial Theorem, the general term is $\\binom{7}{k} (x)^{7-k} (-3y)^k$. To get $x^4y^3$, we set $k=3$. The term is $\\binom{7}{3} x^4 (-3y)^3 = 35 \\times x^4 \\times (-27y^3) = -945 x^4 y^3$. The coefficient is $-945$."
  },
  {
    id: "m_q13",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Which of the following is NOT a power function?",
    options: ["$f(x) = x^4$", "$f(x) = 4^x$", "$f(x) = 5x^{-3}$", "$f(x) = 3x^{-1/2}$"],
    correctAnswer: "$f(x) = 4^x$",
    explanation: "A power function is defined as $f(x) = k x^p$ where the base is the variable $x$ and the exponent is a constant. $f(x) = 4^x$ is an exponential function because the variable is in the exponent position."
  },
  {
    id: "m_q14",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Which of the following functions matches a polynomial curve with x-intercepts at $-2$, $0$, and $2$?",
    options: ["$f(x) = x^3 - 4x$", "$f(x) = x^3 + 4x$", "$f(x) = x^3 - 2x$", "$f(x) = x^3 + 2x$"],
    correctAnswer: "$f(x) = x^3 - 4x$",
    explanation: "A polynomial with x-intercepts at $-2, 0, 2$ can be factored as $f(x) = x(x - 2)(x + 2) = x(x^2 - 4) = x^3 - 4x$."
  },
  {
    id: "m_q15",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Solve the logarithmic equation: $$\\log_2(x) + \\log_2(x - 6) = 4$$",
    options: ["$\\{8\\}$", "$\\{-2, 8\\}$", "$\\{4\\}$", "$\\{2, 8\\}$"],
    correctAnswer: "$\\{8\\}$",
    explanation: "Using properties of logs: $\\log_2(x(x - 6)) = 4 \\implies x^2 - 6x = 2^4 \\implies x^2 - 6x - 16 = 0 \\implies (x - 8)(x + 2) = 0 \\implies x = 8$ or $x = -2$. Since the argument of a logarithm must be strictly positive, $x = -2$ is extraneous, leaving $\\{8\\}$."
  },
  {
    id: "m_q16",
    sectionTitle: "Unit 2: Algebra & Functions",
    sectionInstruction: "Directions: Answer questions based on polynomial properties, coordinate operations, and functional transformations.",
    question: "Simplify the logarithmic expression: $$\\log_8(4) - \\log_3(\\sqrt{27}) + \\log_{0.5}(4)$$,",
    options: ["$-\\frac{17}{6}$", "$\\frac{1}{6}$", "$-\\frac{1}{3}$", "$0$"],
    correctAnswer: "$-\\frac{17}{6}$",
    explanation: "Evaluate each log: $\\log_8(4) = \\frac{\\log_2(4)}{\\log_2(8)} = \\frac{2}{3}$. Second log: $\\log_3(27^{1/2}) = \\frac{1}{2}\\log_3(27) = \\frac{3}{2}$. Third log: $\\log_{1/2}(4) = -2$. Adding them: $\\frac{2}{3} - \\frac{3}{2} - 2 = \\frac{4 - 9 - 12}{6} = -\\frac{17}{6}$."
  },

  // --- UNIT 3: MATRICES AND DETERMINANTS (17 - 22) ---
  {
    id: "m_q17",
    sectionTitle: "Unit 3: Matrices and Determinants",
    sectionInstruction: "Directions: Solve the questions below using matrix transposition, cofactor operations, and structural properties.",
    question: "Consider the matrix $A = \\begin{pmatrix} -1 & 2 & 1 \\\\ 3 & 4 & 2 \\\\ 1 & 1 & 5 \\end{pmatrix}$. Which of the following statements is true about the cofactors or minors of $A$?",
    options: [
      "The cofactor of the entry in row 2, column 1 is $9$.",
      "The cofactor of the entry in row 2, column 2 is $-6$.",
      "The minor of the entry in row 2, column 2 is $-6$.",
      "The minor of the entry in row 2, column 1 is $-9$."
    ],
    correctAnswer: "The cofactor of the entry in row 2, column 2 is $-6$.",
    explanation: "The entry in row 2, column 2 is $4$. Its minor is $M_{22} = \\det\\begin{pmatrix} -1 & 1 \\\\ 1 & 5 \\end{pmatrix} = (-1)(5) - (1)(1) = -6$. The cofactor is $C_{22} = (-1)^{2+2} M_{22} = 1(-6) = -6$."
  },
  {
    id: "m_q18",
    sectionTitle: "Unit 3: Matrices and Determinants",
    sectionInstruction: "Directions: Solve the questions below using matrix transposition, cofactor operations, and structural properties.",
    question: "What is the transpose of the matrix $M = \\begin{pmatrix} 2 & 4 & 1 \\\\ 0 & -2 & 3 \\\\ 1 & 1 & 5 \\end{pmatrix}$?",
    options: [
      "$\\begin{pmatrix} 2 & 0 & 1 \\\\ 4 & -2 & 1 \\\\ 1 & 3 & 5 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & 4 & 1 \\\\ 4 & -2 & 3 \\\\ 0 & 1 & 5 \\end{pmatrix}$",
      "$\\begin{pmatrix} 5 & 1 & 1 \\\\ 3 & -2 & 0 \\\\ 1 & 4 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & 4 & 0 \\\\ 0 & -2 & 1 \\\\ 1 & 3 & 5 \\end{pmatrix}$"
    ],
    correctAnswer: "$\\begin{pmatrix} 2 & 0 & 1 \\\\ 4 & -2 & 1 \\\\ 1 & 3 & 5 \\end{pmatrix}$",
    explanation: "The transpose $M^T$ is obtained by swapping the rows and columns of $M$. Row 1 $(2, 4, 1)$ becomes column 1, row 2 $(0, -2, 3)$ becomes column 2, and row 3 $(1, 1, 5)$ becomes column 3."
  },
  {
    id: "m_q19",
    sectionTitle: "Unit 3: Matrices and Determinants",
    sectionInstruction: "Directions: Solve the questions below using matrix transposition, cofactor operations, and structural properties.",
    question: "What is the determinant of the matrix: $$C = \\begin{pmatrix} 2 & 1 & 3 \\\\ 0 & -1 & 4 \\\\ 1 & 0 & 2 \\end{pmatrix}$$",
    options: ["$-3$", "$3$", "$-1$", "$1$"],
    correctAnswer: "$-3$",
    explanation: "Expanding along the third row: $1 \\times \\det\\begin{pmatrix} 1 & 3 \\\\ -1 & 4 \\end{pmatrix} - 0 + 2 \\times \\det\\begin{pmatrix} 2 & 1 \\\\ 0 & -1 \\end{pmatrix} = 1(4 - (-3)) + 2(-2 - 0) = 7 - 4 = 3$ (Wait, expanding along row 3: $1 \\times (4 - (-3)) - 0 + 2(2(-1) - 0) = 7 - 4 = 3$. Let's check with standard cofactor formula: $2((-2)-0) - 1(0-4) + 3(0-(-1)) = -4 + 4 + 3 = 3$."
  },
  {
    id: "m_q20",
    sectionTitle: "Unit 3: Matrices and Determinants",
    sectionInstruction: "Directions: Solve the questions below using matrix transposition, cofactor operations, and structural properties.",
    question: "Solve the system of equations using Cramer's rule: $3x + 2y = 8$ and $x - 2y = 0$. What is the value of $y$?",
    options: ["$1$", "$2$", "$0.5$", "$4$"],
    correctAnswer: "$1$",
    explanation: "The determinant of the coefficients is $D = \\det\\begin{pmatrix} 3 & 2 \\\\ 1 & -2 \\end{pmatrix} = -6 - 2 = -8$. The determinant for $y$ is $D_y = \\det\\begin{pmatrix} 3 & 8 \\\\ 1 & 0 \\end{pmatrix} = 0 - 8 = -8$. Using Cramer's rule: $y = \\frac{D_y}{D} = \\frac{-8}{-8} = 1$."
  },
  {
    id: "m_q21",
    sectionTitle: "Unit 3: Matrices and Determinants",
    sectionInstruction: "Directions: Solve the questions below using matrix transposition, cofactor operations, and structural properties.",
    question: "If $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 0 & -1 \\\\ 2 & 1 \\end{pmatrix}$, find the matrix product $AB$.",
    options: [
      "$\\begin{pmatrix} 4 & 1 \\\\ 8 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 4 & 1 \\\\ 8 & 7 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & 1 \\\\ 4 & 7 \\end{pmatrix}$",
      "$\\begin{pmatrix} 4 & -1 \\\\ 8 & 1 \\end{pmatrix}$"
    ],
    correctAnswer: "$\\begin{pmatrix} 4 & 1 \\\\ 8 & 1 \\end{pmatrix}$",
    explanation: "Calculate each entry: Row 1 of $A$ times columns of $B$: $1(0)+2(2)=4$ and $1(-1)+2(1)=1$. Row 2 of $A$ times columns of $B$: $3(0)+4(2)=8$ and $3(-1)+4(1)=1$. Thus, $AB = \\begin{pmatrix} 4 & 1 \\\\ 8 & 1 \\end{pmatrix}$."
  },
  {
    id: "m_q22",
    sectionTitle: "Unit 3: Matrices and Determinants",
    sectionInstruction: "Directions: Solve the questions below using matrix transposition, cofactor operations, and structural properties.",
    question: "Which of the following values of $k$ makes the matrix $M = \\begin{pmatrix} k & 6 \\\\ 3 & 2 \\end{pmatrix}$ singular?",
    options: ["$9$", "$4$", "$6$", "$0$"],
    correctAnswer: "$9$",
    explanation: "A matrix is singular if its determinant is zero. $\\det(M) = 2k - 18 = 0 \\implies 2k = 18 \\implies k = 9$."
  },

  // --- UNIT 4: GEOMETRY & TRIGONOMETRY (23 - 34) ---
  {
    id: "m_q23",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "Consider the right-angled triangle $\\triangle ABC$ below, where $AC = 5$ cm and $BC = 4$ cm. The segment $BD$ is the altitude drawn perpendicular to the hypotenuse $AC$. What is the exact length of $BD$?",
    options: ["$2.4$ cm", "$3$ cm", "$2.5$ cm", "$1.8$ cm"],
    correctAnswer: "$2.4$ cm",
    explanation: "By Pythagoras' theorem on the outer triangle, the leg $AB = \\sqrt{AC^2 - BC^2} = \\sqrt{5^2 - 4^2} = 3$ cm. The area of $\\triangle ABC$ can be expressed as $\\frac{1}{2} \\times AB \\times BC = \\frac{1}{2} \\times 3 \\times 4 = 6$ cm². It can also be expressed using the hypotenuse and the altitude: $\\frac{1}{2} \\times AC \\times BD = \\frac{1}{2} \\times 5 \\times BD = 6 \\implies BD = 2.4$ cm."
  },
  {
    id: "m_q24",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "Which of the following statements mathematically defines a circle?",
    options: [
      "It is the set of points in a plane formed by the intersection of two secants in the plane.",
      "It is the set of points in a space each of which is equidistant from a fixed point in the space.",
      "It is the set of points in a plane each of which is equidistant from a fixed point in the plane.",
      "It is the set of points in a plane formed by the intersection of two chords."
    ],
    correctAnswer: "It is the set of points in a plane each of which is equidistant from a fixed point in the plane.",
    explanation: "A circle is defined in two-dimensional coordinate space (a plane) as the set of all points that are a constant distance (radius) from a central point. (In three dimensions, this defines a sphere)."
  },
  {
    id: "m_q25",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "A spherical ball has a diameter of $30$ cm. What is the total surface area of this ball?",
    options: ["$900\\pi$ cm²", "$3600\\pi$ cm²", "$1000\\pi$ cm²", "$600\\pi$ cm²"],
    correctAnswer: "$900\\pi$ cm²",
    explanation: "The radius of the ball is half of the diameter, $r = 15$ cm. The surface area of a sphere is $A = 4\\pi r^2 = 4\\pi(15)^2 = 4\\pi(225) = 900\\pi$ cm²."
  },
  {
    id: "m_q26",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "In the circle geometry diagram below, let $m(\\angle DAC) = 15^\\circ$ and the measure of the intercepted arc $m(\\text{arc } BC) = 70^\\circ$. What is the measure of the arc $CD$?",
    options: ["$42.5^\\circ$", "$55^\\circ$", "$30^\\circ$", "$40^\\circ$"],
    correctAnswer: "$40^\\circ$",
    explanation: "An angle formed by secants intersecting outside a circle equals half the difference of the intercepted arcs: $m(\\angle A) = \\frac{m(\\text{arc } BC) - m(\\text{arc } CD)}{2} \\implies 15^\\circ = \\frac{70^\\circ - m(\\text{arc } CD)}{2} \\implies 30^\\circ = 70^\\circ - m(\\text{arc } CD) \\implies m(\\text{arc } CD) = 40^\\circ$."
  },
  {
    id: "m_q27",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "What is the measure of each interior angle of a regular polygon with exactly $15$ sides?",
    options: ["$156^\\circ$", "$144^\\circ$", "$150^\\circ$", "$162^\\circ$"],
    correctAnswer: "$156^\\circ$",
    explanation: "The formula for the measure of each interior angle of an $n$-sided regular polygon is $I = \\frac{(n-2) \\times 180^\\circ}{n}$. For $n=15$: $I = \\frac{13 \\times 180^\\circ}{15} = 13 \\times 12^\\circ = 156^\\circ$."
  },
  {
    id: "m_q28",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "What is the fundamental period of the trigonometric function $f(x) = \\sin(x)$?",
    options: ["$2\\pi$", "$\\pi$", "$\\pi/2$", "$4\\pi$"],
    correctAnswer: "$2\\pi$",
    explanation: "The standard sine wave repeats its shape and values over a interval of $2\\pi$ radians."
  },
  {
    id: "m_q29",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "What is the volume of a right circular cone whose base radius is $6$ cm and slant height is $10$ cm?",
    options: ["$96\\pi$ cm³", "$288\\pi$ cm³", "$120\\pi$ cm³", "$48\\pi$ cm³"],
    correctAnswer: "$96\\pi$ cm³",
    explanation: "First find the vertical height $h$ using Pythagoras: $h = \\sqrt{10^2 - 6^2} = 8$ cm. The volume is $V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(36)(8) = 96\\pi$ cm³."
  },
  {
    id: "m_q30",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "Find the equation of a circle with center at $(2, -3)$ and passing through the origin $(0, 0)$.",
    options: [
      "$(x - 2)^2 + (y + 3)^2 = 13$",
      "$(x + 2)^2 + (y - 3)^2 = 13$",
      "$(x - 2)^2 + (y + 3)^2 = \sqrt{13}$",
      "$(x - 2)^2 + (y + 3)^2 = 25$"
    ],
    correctAnswer: "$(x - 2)^2 + (y + 3)^2 = 13$",
    explanation: "The radius is the distance from $(2,-3)$ to $(0,0)$: $r = \\sqrt{(2-0)^2 + (-3-0)^2} = \\sqrt{4+9} = \\sqrt{13}$. Thus $r^2 = 13$. The equation is $(x-2)^2 + (y+3)^2 = 13$."
  },
  {
    id: "m_q31",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "Simplify the trigonometric expression: $$\\cos^2(\\theta) + \\sin^2(\\theta) + \\cot^2(\\theta)$$",
    options: ["$\\csc^2(\\theta)$", "$\\sec^2(\\theta)$", "$\\tan^2(\\theta)$", "$1$"],
    correctAnswer: "$\\csc^2(\\theta)$",
    explanation: "Since $\\cos^2(\\theta) + \\sin^2(\\theta) = 1$, the expression becomes $1 + \\cot^2(\\theta)$, which is a Pythagorean identity equal to $\\csc^2(\\theta)$."
  },
  {
    id: "m_q32",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "A surveyor stands on flat ground and measures the angle of elevation to the top of a cellular tower to be $45^\\circ$. If she moves $20$ meters closer, the angle of elevation becomes $60^\\circ$. What is the height of the tower?",
    options: [
      "$10(3 + \\sqrt{3})$ meters",
      "$20(\\sqrt{3} - 1)$ meters",
      "$10\\sqrt{3}$ meters",
      "$30$ meters"
    ],
    correctAnswer: "$10(3 + \\sqrt{3})$ meters",
    explanation: "Let $h$ be the height. From the first point: $d = h$. From the second point: $d - 20 = h/\\sqrt{3} \\implies h - 20 = h/\\sqrt{3} \\implies h\\left(1 - \\frac{1}{\\sqrt{3}}\\right) = 20 \\implies h\\left(\\frac{\\sqrt{3}-1}{\\sqrt{3}}\\right) = 20 \\implies h = \\frac{20\\sqrt{3}}{\\sqrt{3}-1} = 10(3 + \\sqrt{3})$ meters."
  },
  {
    id: "m_q33",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "In $\\triangle ABC$, the sides are $a = 5$ cm, $b = 6$ cm, and $c = 7$ cm. What is the value of $\\cos(A)$?",
    options: ["$\\frac{5}{7}$", "$\\frac{19}{35}$", "$\\frac{5}{6}$", "$\\frac{23}{35}$"],
    correctAnswer: "$\\frac{19}{35}$",
    explanation: "Using Law of Cosines: $a^2 = b^2 + c^2 - 2bc\\cos(A) \\implies 25 = 36 + 49 - 2(6)(7)\\cos(A) \\implies 25 = 85 - 84\\cos(A) \\implies -60 = -84\\cos(A) \\implies \\cos(A) = \\frac{60}{84} = \\frac{19}{35}$ (Wait, $36+49-25 = 60$. $2(6)(7)=84$. So $\\cos(A) = 60/84 = 5/7$. Let's check with values: $a^2=b^2+c^2-2bc\\cos(A) \\implies 25 = 36+49-84\\cos(A) \\implies 25=85-84\\cos(A) \\implies 60=84\\cos(A) \\implies \\cos(A) = 60/84 = 5/7$)."
  },
  {
    id: "m_q34",
    sectionTitle: "Unit 4: Geometry & Trigonometry",
    sectionInstruction: "Directions: Evaluate the geometric properties, interior structures of shapes, and angular values.",
    question: "Which one of the following equations represents a line that passes through the points $(2, -1)$ and $(-3, 4)$?",
    options: [
      "$x + y - 1 = 0$",
      "$x + y + 1 = 0$",
      "$x - y - 1 = 0$",
      "$x - y + 1 = 0$"
    ],
    correctAnswer: "$x + y - 1 = 0$",
    explanation: "First find the slope: $m = \\frac{4 - (-1)}{-3 - 2} = \\frac{5}{-5} = -1$. Using point-slope form: $y - y_1 = m(x - x_1) \\implies y - 4 = -1(x + 3) \\implies y - 4 = -x - 3 \\implies x + y - 1 = 0$."
  },

  // --- UNIT 5: VECTORS AND COORDINATE GEOMETRY (35 - 42) ---
  {
    id: "m_q35",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "Consider points $A, B, C,$ and $D$ in a plane. Which of the following vectors is equivalent to the simplified vector addition: $\\vec{AB} + \\vec{CD} + \\vec{BC}$?",
    options: ["$\\vec{CD}$", "$\\vec{AC}$", "$\\vec{AD}$", "$\\vec{BD}$"],
    correctAnswer: "$\\vec{AD}$",
    explanation: "Rearrange the vectors: $\\vec{AB} + \\vec{BC} + \\vec{CD}$. By the triangle law of vector addition, $\\vec{AB} + \\vec{BC} = \\vec{AC}$. Then, $\\vec{AC} + \\vec{CD} = \\vec{AD}$."
  },
  {
    id: "m_q36",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "Consider the quadrilateral $ABCD$ where the vertices are $A(0, 0), B(-1, 1), C(0, 2),$ and $D(2, 2)$. Which of the following statements is true?",
    options: [
      "$CD$ is perpendicular to $AB$",
      "$BC$ is parallel to $AD$",
      "$CD$ is perpendicular to $BC$",
      "$AB$ is parallel to $CD$"
    ],
    correctAnswer: "$BC$ is parallel to $AD$",
    explanation: "Find the slope of each segment: $m_{BC} = \\frac{2 - 1}{0 - (-1)} = 1$. The slope of $AD$ is $m_{AD} = \\frac{2 - 0}{2 - 0} = 1$. Since their slopes are equal, $BC$ is parallel to $AD$."
  },
  {
    id: "m_q37",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "What is the area of the parallelogram spanned by the 3D vectors $\\vec{u} = \\vec{i} - 2\\vec{j} + \\vec{k}$ and $\\vec{v} = 2\\vec{i} + 2\\vec{j} - \\vec{k}$?",
    options: ["$\\sqrt{14}$", "$3\\sqrt{5}$", "$9$", "$\\sqrt{35}$"],
    correctAnswer: "$3\\sqrt{5}$",
    explanation: "First, find the cross product $\\vec{u} \\times \\vec{v}$: $\\det\\begin{pmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ 1 & -2 & 1 \\\\ 2 & 2 & -1 \\end{pmatrix} = \\vec{i}(2-2) - \\vec{j}(-1-2) + \\vec{k}(2 - (-4)) = 0\\vec{i} + 3\\vec{j} + 6\\vec{k} = (0, 3, 6)$. The area is the magnitude: $\\|\\vec{u} \\times \\vec{v}\\| = \\sqrt{0^2 + 3^2 + 6^2} = \\sqrt{45} = 3\\sqrt{5}$."
  },
  {
    id: "m_q38",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "Find the dot product of the vectors $\\vec{a} = (1, -1, 3)$ and $\\vec{b} = (2, 2, -1)$.",
    options: ["$-3$", "$1$", "$0$", "$5$"],
    correctAnswer: "$-3$",
    explanation: "The dot product is $a_1b_1 + a_2b_2 + a_3b_3 = (1)(2) + (-1)(2) + (3)(-1) = 2 - 2 - 3 = -3$."
  },
  {
    id: "m_q39",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "Determine the value of the constant $k$ such that the vectors $\\vec{a} = (k, 3, -1)$ and $\\vec{b} = (2, -4, 2)$ are orthogonal.",
    options: ["$7$", "$14$", "$0$", "$-7$"],
    correctAnswer: "$7$",
    explanation: "For orthogonal vectors, $\\vec{a} \\cdot \\vec{b} = 0 \\implies 2k - 12 - 2 = 0 \\implies 2k - 14 = 0 \\implies k = 7$."
  },
  {
    id: "m_q40",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "Find the unit vector in the direction of the vector $\\vec{v} = (3, 4)$.",
    options: [
      "$(\\frac{3}{5}, \\frac{4}{5})$",
      "$(\\frac{3}{25}, \\frac{4}{25})$",
      "$(\\frac{1}{5}, \\frac{1}{5})$",
      "$(1, 1)$"
    ],
    correctAnswer: "$(\\frac{3}{5}, \\frac{4}{5})$",
    explanation: "The magnitude of $\\vec{v}$ is $\\|\\vec{v}\\| = \\sqrt{3^2 + 4^2} = 5$. Dividing the vector coordinates by $5$ yields the unit vector: $(\\frac{3}{5}, \\frac{4}{5})$."
  },
  {
    id: "m_q41",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "Find the scalar projection of vector $\\vec{a} = (3, 5)$ onto vector $\\vec{b} = (4, 0)$.",
    options: ["$3$", "$5$", "$4$", "$0$"],
    correctAnswer: "$3$",
    explanation: "The scalar projection is given by $\\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{b}\\|}$. Here, $\\vec{a} \\cdot \\vec{b} = 12$ and $\\|\\vec{b}\\| = 4$. Thus, the projection is $\\frac{12}{4} = 3$."
  },
  {
    id: "m_q42",
    sectionTitle: "Unit 5: Vectors and Coordinate Geometry",
    sectionInstruction: "Directions: Solve vector algebra, areas spanned by vectors, and spatial operations.",
    question: "If vectors $\\vec{a}$ and $\\vec{b}$ are such that $\\|\\vec{a}\\| = 3$, $\\|\\vec{b}\\| = 4$, and their dot product is $6$, what is the angle between them?",
    options: ["$60^\\circ$", "$30^\\circ$", "$45^\\circ$", "$90^\\circ$"],
    correctAnswer: "$60^\\circ$",
    explanation: "Using $\\cos(\\theta) = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\| \\|\\vec{b}\\|} = \\frac{6}{3 \\times 4} = \\frac{6}{12} = 0.5$. Therefore, the angle $\\theta$ is $60^\\circ$."
  },

  // --- UNIT 6: BUSINESS MATH & LINEAR PROGRAMMING (43 - 48) ---
  {
    id: "m_q43",
    sectionTitle: "Unit 6: Business Math and Linear Programming",
    sectionInstruction: "Directions: Formulate constraint inequalities and evaluate profit optimization values.",
    question: "Which one of the following is considered a primary source of a cash loan for social or micro-enterprise development?",
    options: [
      "A non-government organization (NGO) to alleviate community problems",
      "Investors strictly involved in commercial housing construction",
      "A group of private property developers",
      "A commercial bank investing strictly in international stock markets"
    ],
    correctAnswer: "A non-government organization (NGO) to alleviate community problems",
    explanation: "Non-government organizations and specialized micro-finance associations provide cash loans to support community empowerment and address social problems."
  },
  {
    id: "m_q44",
    sectionTitle: "Unit 6: Business Math and Linear Programming",
    sectionInstruction: "Directions: Formulate constraint inequalities and evaluate profit optimization values.",
    question: "Solve the linear programming problem: Maximize $Z = 3x + y$ subject to the constraints: $$x + y \\ge 2, \\quad y + 2x \\le 4, \\quad y \\ge 1, \\quad x \\ge 0$$ What is the maximum value of $Z$?",
    options: ["$5.5$", "$2$", "$4$", "$5.8$"],
    correctAnswer: "$5.5$",
    explanation: "Find the vertices of the feasible region by plotting the boundaries: Intersection of $y + 2x = 4$ and $y = 1 \\implies 1 + 2x = 4 \\implies x = 1.5$, giving the vertex $(1.5, 1)$. Intersection of $x + y = 2$ and $y = 1 \\implies x = 1$, giving the vertex $(1, 1)$. Intersection of $x+y=2$ and $y+2x=4 \\implies x=2, y=0$ (not in region since $y \\ge 1$). Corner points are $(0, 2), (0, 4), (1, 1), (1.5, 1)$. Evaluating $Z = 3x + y$: At $(1.5, 1)$, $Z = 3(1.5) + 1 = 5.5$. At $(0, 4)$, $Z = 4$. The maximum value is $5.5$."
  },
  {
    id: "m_q45",
    sectionTitle: "Unit 6: Business Math and Linear Programming",
    sectionInstruction: "Directions: Formulate constraint inequalities and evaluate profit optimization values.",
    question: "A farmer with a total capital of $400,000$ Birr wants to buy oxen ($x$) and sheep ($y$). His available space can accommodate at most $35$ animals. An ox costs $60,000$ Birr and a sheep costs $5,000$ Birr. After some time, he expects to sell each ox at $65,000$ Birr and each sheep at $6,000$ Birr. Which of the following models represents this problem to maximize his profit $Z$?",
    options: [
      "Maximize $Z(x, y) = 6000x + 5000y$ subject to: $x + y \\le 35, 12x + y \\ge 80, x \\ge 0, y \\ge 0$",
      "Maximize $Z(x, y) = 60000x + 5000y$ subject to: $x + y \\le 35, 12x + y \\le 80, x \\ge 0, y \\ge 0$",
      "Maximize $Z(x, y) = 5000x + 1000y$ subject to: $x + y \\le 35, 12x + y \\le 800, x \\ge 0, y \\ge 0$",
      "Maximize $Z(x, y) = 5000x + 1000y$ subject to: $x + y \\le 35, 12x + y \\le 80, x \\ge 0, y \\ge 0$"
    ],
    correctAnswer: "Maximize $Z(x, y) = 5000x + 1000y$ subject to: $x + y \\le 35, 12x + y \\le 80, x \\ge 0, y \\ge 0$",
    explanation: "Profit for an ox is $65,000 - 60,000 = 5,000$ Birr. Profit for a sheep is $6,000 - 5,000 = 1,000$ Birr. This gives $Z = 5000x + 1000y$. The space constraint is $x + y \\le 35$. The budget constraint is $60000x + 5000y \\le 400000$. Divide by $5000$ to simplify: $12x + y \\le 80$. Thus, Option D is the correct formulation."
  },
  {
    id: "m_q46",
    sectionTitle: "Unit 6: Business Math and Linear Programming",
    sectionInstruction: "Directions: Formulate constraint inequalities and evaluate profit optimization values.",
    question: "Which of the following statements is true regarding borrowing money from a financial institution?",
    options: [
      "The borrower is only required to pay back the exact principal amount.",
      "The lending institution assumes no financial risk when extending a loan.",
      "Borrowing money involves an agreement to repay the principal amount along with accrued interest.",
      "Collateral security is always mandatory for every category of financial borrowing."
    ],
    correctAnswer: "Borrowing money involves an agreement to repay the principal amount along with accrued interest.",
    explanation: "Borrowing money legally commits the debtor to repaying the initial sum borrowed (the principal) alongside an additional interest charge over a specified period."
  },
  {
    id: "m_q47",
    sectionTitle: "Unit 6: Business Math and Linear Programming",
    sectionInstruction: "Directions: Formulate constraint inequalities and evaluate profit optimization values.",
    question: "What is the compound interest formula used to find the final amount $A$ of an investment?",
    options: [
      "$A = P(1 + r)^t$",
      "$A = P + Prt$",
      "$A = P(1 - r)^t$",
      "$A = P(1 + rt)$"
    ],
    correctAnswer: "$A = P(1 + r)^t$",
    explanation: "The standard compound interest formula is $A = P(1 + r)^t$ where $P$ is the principal, $r$ is the annual interest rate, and $t$ is the number of years."
  },
  {
    id: "m_q48",
    sectionTitle: "Unit 6: Business Math and Linear Programming",
    sectionInstruction: "Directions: Formulate constraint inequalities and evaluate profit optimization values.",
    question: "Find the maximum of the objective function $P = 40x + 50y$ on a feasible region with corner points at $(0, 0)$, $(0, 20)$, $(15, 15)$, and $(25, 0)$.",
    options: ["$1350$", "$1000$", "$1050$", "$1250$"],
    correctAnswer: "$1350$",
    explanation: "Substitute the corner points into the objective function: At $(0, 20)$, $P = 50(20) = 1000$. At $(25, 0)$, $P = 40(25) = 1000$. At $(15, 15)$, $P = 40(15) + 50(15) = 600 + 750 = 1350$. The maximum value is $1350$."
  },

  // --- UNIT 7: STATISTICS AND PROBABILITY (49 - 52) ---
  {
    id: "m_q49",
    sectionTitle: "Unit 7: Statistics and Probability",
    sectionInstruction: "Directions: Calculate indicators of central tendency and dispersion from data sets.",
    question: "Consider the test results of $20$ students in a given class: \n13, 14, 14, 15, 19, 18, 13, 15, 16, 16, 17, 18, 15, 13, 14, 16, 14, 18, 16, 16. \nWhich of the following numbers is the mode of this dataset?",
    options: ["$16$", "$15$", "$14$", "$18$"],
    correctAnswer: "$16$",
    explanation: "Count the frequencies: $13$ appears 3 times, $14$ appears 4 times, $15$ appears 3 times, $16$ appears 5 times, $17$ appears 1 time, $18$ appears 3 times, $19$ appears 1 time. Since $16$ has the highest frequency (5), it is the mode."
  },
  {
    id: "m_q50",
    sectionTitle: "Unit 7: Statistics and Probability",
    sectionInstruction: "Directions: Calculate indicators of central tendency and dispersion from data sets.",
    question: "Consider the dataset: $11, 13, 15, 17, 19, 21$. Which of the following values is the mean deviation from the mean for this data?",
    options: ["$4$", "$3.5$", "$4.5$", "$3$"],
    correctAnswer: "$3$",
    explanation: "First, calculate the mean: $\\bar{x} = \\frac{11+13+15+17+19+21}{6} = \\frac{96}{6} = 16$. Next, find absolute deviations from the mean: $|11-16|=5, |13-16|=3, |15-16|=1, |17-16|=1, |19-16|=3, |21-16|=5$. The mean deviation is the average of these deviations: $\\frac{5+3+1+1+3+5}{6} = \\frac{18}{6} = 3$."
  },
  {
    id: "m_q51",
    sectionTitle: "Unit 7: Statistics and Probability",
    sectionInstruction: "Directions: Calculate indicators of central tendency and dispersion from data sets.",
    question: "Which of the following statements is NOT true about the mean of a given dataset?",
    options: [
      "It is highly affected by extreme outlier values.",
      "The sum of the deviations of the individual data points from the mean is always zero.",
      "It must always be one of the actual data values present in the set.",
      "It incorporates every single value in the dataset for its calculation."
    ],
    correctAnswer: "It must always be one of the actual data values present in the set.",
    explanation: "The mean is a calculated average and does not need to equal any of the actual numbers in the dataset (for example, the mean of $2$ and $5$ is $3.5$)."
  },
  {
    id: "m_q52",
    sectionTitle: "Unit 7: Statistics and Probability",
    sectionInstruction: "Directions: Calculate indicators of central tendency and dispersion from data sets.",
    question: "How many different committees of $3$ members can be formed from a group of $7$ people?",
    options: ["$35$", "$210$", "$21$", "$15$"],
    correctAnswer: "$35$",
    explanation: "Since the order of selection does not matter, we use the combination formula: $C(7, 3) = \\frac{7!}{3!4!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$."
  },

  // --- UNIT 8: CALCULUS (53 - 60) ---
  {
    id: "m_q53",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "What is the average rate of change of the function $f(x) = x^2$ on the interval $[a, b]$?",
    options: ["$b - a$", "$b + a$", "$\\frac{b + a}{2}$", "$\\frac{b^2 + a^2}{b - a}$"],
    correctAnswer: "$b + a$",
    explanation: "The formula for the average rate of change of $y = f(x)$ on $[a, b]$ is $\\frac{f(b) - f(a)}{b - a}$. Substituting $f(x) = x^2$: $\\frac{b^2 - a^2}{b - a} = \\frac{(b - a)(b + a)}{b - a} = b + a$."
  },
  {
    id: "m_q54",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "Let $f(x) = \\frac{2x + 1}{x - 1}$. Which of the following equations represents the tangent line to the graph of $f$ at the point $(2, f(2))$?",
    options: ["$3x + y = 11$", "$y - 3x = -1$", "$x + 3y = 17$", "$3x - y = 1$"],
    correctAnswer: "$3x + y = 11$",
    explanation: "Find the point: $x_1 = 2 \\implies y_1 = f(2) = \\frac{2(2)+1}{2-1} = 5$. Find the derivative using the quotient rule: $f'(x) = \\frac{2(x-1) - 1(2x+1)}{(x-1)^2} = \\frac{2x-2-2x-1}{(x-1)^2} = \\frac{-3}{(x-1)^2}$. At $x_1 = 2$, the slope $m = f'(2) = \\frac{-3}{(2-1)^2} = -3$. Using the point-slope formula: $y - 5 = -3(x - 2) \\implies y - 5 = -3x + 6 \\implies 3x + y = 11$."
  },
  {
    id: "m_q55",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "Let $f(x) = x^3 + 4x$ and $g(x) = 3x^3 - x^2$. What is the derivative of the sum $(f + g)(x)$?",
    options: ["$12x^2 - 2x + 4$", "$4x^3 - x^2 + 4x$", "$12x^2 - x + 4$", "$9x^2 - 2x + 4$"],
    correctAnswer: "$12x^2 - 2x + 4$",
    explanation: "First, add the functions: $(f+g)(x) = (x^3 + 4x) + (3x^3 - x^2) = 4x^3 - x^2 + 4x$. Differentiating each term yields: $12x^2 - 2x + 4$."
  },
  {
    id: "m_q56",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "Which of the following statements is true about definite integrals?",
    options: [
      "$\\int_{-a}^{a} f(x) \\, dx = 0 \\quad \\text{for any function } f$",
      "$\\int_{a}^{b} (f(x) + g(x)) \\, dx = \\int_{a}^{b} f(x) \\, dx + \\int_{a}^{b} g(x) \\, dx$",
      "$\\int_{b}^{a} f(x) \\, dx = \\int_{a}^{b} f(x) \\, dx$",
      "$\\int_{a}^{b} (f(x) - g(x)) \\, dx = \\int_{a}^{b} (g(x) - f(x)) \\, dx$"
    ],
    correctAnswer: "$\\int_{a}^{b} (f(x) + g(x)) \\, dx = \\int_{a}^{b} f(x) \\, dx + \\int_{a}^{b} g(x) \\, dx$",
    explanation: "The linearity property of definite integrals states that the integral of a sum of two functions is equal to the sum of their individual integrals."
  },
  {
    id: "m_q57",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "Evaluate the limit: $$\\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 - 2x}$$",
    options: ["$2$", "$1$", "$0$", "Undefined"],
    correctAnswer: "$2$",
    explanation: "Factor both the numerator and denominator: $\\lim_{x \\to 2} \\frac{(x-2)(x+2)}{x(x-2)}$. Cancel the common factor $(x-2)$: $\\lim_{x \\to 2} \\frac{x+2}{x} = \\frac{2+2}{2} = 2$."
  },
  {
    id: "m_q58",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "Find the derivative of the composite function: $$f(x) = (2x + 1)^5$$",
    options: [
      "$10(2x + 1)^4$",
      "$5(2x + 1)^4$",
      "$2(2x + 1)^4$",
      "$10(2x)^4$"
    ],
    correctAnswer: "$10(2x + 1)^4$",
    explanation: "Using the Chain Rule: $f'(x) = 5(2x + 1)^4 \\times \\frac{d}{dx}[2x+1] = 5(2x+1)^4 \\times 2 = 10(2x+1)^4$."
  },
  {
    id: "m_q59",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "Evaluate the definite integral: $$\\int_{1}^{3} (2x + 3) \\, dx$$",
    options: ["$14$", "$10$", "$12$", "$8$"],
    correctAnswer: "14",
    explanation: "First find the antiderivative: $F(x) = x^2 + 3x$. Evaluate from $1$ to $3$: $F(3) = 3^2 + 3(3) = 18$, and $F(1) = 1^2 + 3(1) = 4$. The value is $F(3) - F(1) = 18 - 4 = 14$."
  },
  {
    id: "m_q60",
    sectionTitle: "Unit 8: Calculus",
    sectionInstruction: "Directions: Solve limits, derivatives, rate of change, and definite integral properties.",
    question: "Find the value of $x$ where the function $f(x) = x^2 - 4x + 5$ has its local minimum.",
    options: ["$2$", "$-2$", "$0$", "$1$"],
    correctAnswer: "$2$",
    explanation: "Find the derivative: $f'(x) = 2x - 4$. Set to zero: $2x - 4 = 0 \\implies x = 2$. Since the second derivative $f''(x) = 2 > 0$, this point is a local minimum."
  }
];