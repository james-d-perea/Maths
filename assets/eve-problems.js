/* ======================================================
   Eve's problem generators (age 11 · grade 5-6 skills)
   Topic focus: Order of Operations (PEMDAS)
   Each generator takes an rng function and returns
   { question, answer, tolerance? }
   All results are kept non-negative whole numbers.
   ====================================================== */

const EVE_GENERATORS = [

  // 1. Addition + multiplication (no parens — multiplication first)
  function addThenMultiply(rng) {
    const a = randInt(rng, 1, 15);
    const b = randInt(rng, 2, 9);
    const c = randInt(rng, 2, 9);
    return {
      question: `${a} + ${b} × ${c} = ?`,
      answer: a + b * c,
    };
  },

  // 2. Multiplication then subtraction
  function multiplyThenSubtract(rng) {
    const a = randInt(rng, 2, 9);
    const b = randInt(rng, 2, 9);
    let c = randInt(rng, 1, a * b - 1);
    if (c < 1) c = 1;
    return {
      question: `${a} × ${b} − ${c} = ?`,
      answer: a * b - c,
    };
  },

  // 3. Parentheses first, then multiply
  function parensThenMultiply(rng) {
    const a = randInt(rng, 1, 12);
    const b = randInt(rng, 1, 12);
    const c = randInt(rng, 2, 9);
    return {
      question: `(${a} + ${b}) × ${c} = ?`,
      answer: (a + b) * c,
    };
  },

  // 4. Division then addition
  function divideThenAdd(rng) {
    const b = randInt(rng, 2, 9);
    const quotient = randInt(rng, 2, 12);
    const a = b * quotient;
    const c = randInt(rng, 1, 20);
    return {
      question: `${a} ÷ ${b} + ${c} = ?`,
      answer: quotient + c,
    };
  },

  // 5. Multiplication with subtraction inside parentheses
  function multiplyParenSubtract(rng) {
    const a = randInt(rng, 2, 9);
    const b = randInt(rng, 3, 15);
    const c = randInt(rng, 1, b - 1);
    return {
      question: `${a} × (${b} − ${c}) = ?`,
      answer: a * (b - c),
    };
  },

  // 6. A simple exponent (square) combined with multiplication
  function squareThenMultiply(rng) {
    const a = randInt(rng, 2, 6);
    const b = randInt(rng, 2, 9);
    const c = randInt(rng, 2, 9);
    return {
      question: `${a}² + ${b} × ${c} = ?`,
      answer: a * a + b * c,
    };
  },

  // 7. Three-step expression: add, multiply, subtract
  function threeStepMix(rng) {
    const a = randInt(rng, 1, 10);
    const b = randInt(rng, 2, 9);
    const c = randInt(rng, 2, 9);
    const maxD = Math.max(1, Math.min(20, a + b * c - 1));
    const d = randInt(rng, 1, maxD);
    return {
      question: `${a} + ${b} × ${c} − ${d} = ?`,
      answer: a + b * c - d,
    };
  },
];
