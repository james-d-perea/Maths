/* ======================================================
   Isla's problem generators (age 13 · grade 7-8 skills)
   Topic focus: Pre-Algebra / Algebra
   Each generator takes an rng function and returns
   { question, answer, tolerance? }
   ====================================================== */

const ISLA_GENERATORS = [

  // 1. One-step equations (add, subtract, multiply, divide)
  function oneStepEquation(rng) {
    const kind = choice(rng, ["add", "sub", "mul", "div"]);
    if (kind === "add") {
      const x = randInt(rng, -20, 20) || 4;
      const a = randInt(rng, 2, 30);
      const c = x + a;
      return { question: `x + ${a} = ${c}. Solve for x.`, answer: x };
    }
    if (kind === "sub") {
      const x = randInt(rng, -20, 20) || 4;
      const a = randInt(rng, 2, 30);
      const c = x - a;
      return { question: `x − ${a} = ${c}. Solve for x.`, answer: x };
    }
    if (kind === "mul") {
      const x = randInt(rng, -12, 12) || 3;
      const a = randInt(rng, 2, 9);
      const c = a * x;
      return { question: `${a}x = ${c}. Solve for x.`, answer: x };
    }
    // div
    const a = randInt(rng, 2, 9);
    const c = randInt(rng, -10, 10) || 2; // this is x ÷ a
    const x = a * c;
    return { question: `x ÷ ${a} = ${c}. Solve for x.`, answer: x };
  },

  // 2. Two-step equation
  function twoStepEquation(rng) {
    const a = randInt(rng, 2, 9);
    let x = randInt(rng, -12, 12);
    while (x === 0) x = randInt(rng, -12, 12);
    const b = randInt(rng, -20, 20);
    const c = a * x + b;
    return {
      question: `${a}x${signedTerm(b)} = ${c}. Solve for x.`,
      answer: x,
    };
  },

  // 3. Distributive property equation
  function distributiveEquation(rng) {
    const a = randInt(rng, 2, 6);
    let x = randInt(rng, -10, 10);
    while (x === 0) x = randInt(rng, -10, 10);
    let b = randInt(rng, -10, 10);
    while (b === 0) b = randInt(rng, -10, 10);
    const c = a * (x + b);
    return {
      question: `${a}(x${signedTerm(b)}) = ${c}. Solve for x.`,
      answer: x,
    };
  },

  // 4. Variables on both sides
  function bothSidesEquation(rng) {
    let a = randInt(rng, 2, 9);
    let c = randInt(rng, 2, 9);
    while (c === a) c = randInt(rng, 2, 9);
    let x = randInt(rng, -12, 12);
    while (x === 0) x = randInt(rng, -12, 12);
    const b = randInt(rng, -15, 15);
    const d = (a - c) * x + b;
    return {
      question: `${a}x${signedTerm(b)} = ${c}x${signedTerm(d)}. Solve for x.`,
      answer: x,
    };
  },

  // 5. Evaluate an expression by substitution
  function evaluateExpression(rng) {
    const xVal = randInt(rng, -10, 10);
    const a = randInt(rng, 2, 9);
    const b = randInt(rng, -20, 20);
    return {
      question: `If x = ${xVal}, what is ${a}x${signedTerm(b)}?`,
      answer: a * xVal + b,
    };
  },

  // 6. Exponents and square roots
  function exponentsOrRoots(rng) {
    if (rng() > 0.5) {
      const a = randInt(rng, 2, 15);
      return { question: `${a}² = ?`, answer: a * a };
    } else {
      const a = randInt(rng, 2, 12);
      const sq = a * a;
      return { question: `√${sq} = ?`, answer: a };
    }
  },
];
