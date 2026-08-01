/* ======================================================
   Isla's problem generators (age 13 · grade 7-8 skills)
   Topics: two-step equations, percentages, fraction/decimal
   operations, ratios, negative numbers & order of operations.
   Each generator takes an rng function and returns
   { question, answer, tolerance? }
   ====================================================== */

const ISLA_GENERATORS = [

  // 1. Two-step linear equation
  function twoStepEquation(rng) {
    const a = randInt(rng, 2, 9);
    let x = randInt(rng, -12, 12);
    while (x === 0) x = randInt(rng, -12, 12);
    const b = randInt(rng, -20, 20);
    const c = a * x + b;
    const bPart = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
    return {
      question: `${a}x ${bPart} = ${c}. Solve for x.`,
      answer: x,
    };
  },

  // 2. Percentage of a number
  function percentageOf(rng) {
    const base = choice(rng, [20, 40, 50, 60, 80, 90, 120, 150, 200, 240]);
    const pct = choice(rng, [5, 10, 15, 20, 25, 50, 75]);
    const ans = round2((base * pct) / 100);
    return {
      question: `What is ${pct}% of ${base}?`,
      answer: ans,
      tolerance: 0.05,
    };
  },

  // 3. Fraction multiplication
  function fractionMultiply(rng) {
    const d1 = randInt(rng, 2, 6);
    const n1 = randInt(rng, 1, d1 - 1);
    const d2 = randInt(rng, 2, 6);
    const n2 = randInt(rng, 1, d2 - 1);
    const ans = round2((n1 * n2) / (d1 * d2));
    return {
      question: `${n1}/${d1} × ${n2}/${d2} = ? (answer as a decimal, e.g. 0.25)`,
      answer: ans,
      tolerance: 0.01,
    };
  },

  // 4. Ratio word problem
  function ratioWordProblem(rng) {
    const r1 = randInt(rng, 2, 5);
    let r2 = randInt(rng, 2, 5);
    while (r2 === r1) r2 = randInt(rng, 2, 5);
    const k = randInt(rng, 2, 8);
    const amount1 = r1 * k;
    const ans = r2 * k;
    const pairs = [
      ["flour", "sugar", "cups"],
      ["blue paint", "yellow paint", "litres"],
      ["red beads", "white beads", "beads"],
      ["orange juice", "water", "cups"],
    ];
    const [thingA, thingB, unit] = choice(rng, pairs);
    return {
      question: `A recipe mixes ${thingA} and ${thingB} in a ratio of ${r1}:${r2}. If you use ${amount1} ${unit} of ${thingA}, how many ${unit} of ${thingB} do you need?`,
      answer: ans,
    };
  },

  // 5. Negative numbers & order of operations
  function orderOfOperations(rng) {
    const a = randInt(rng, -10, 10) || 3;
    const b = randInt(rng, 2, 9);
    const c = randInt(rng, 2, 9);
    const pattern = choice(rng, ["addMul", "parenMul", "subMul"]);
    if (pattern === "addMul") {
      return { question: `${a} + ${b} × ${c} = ?`, answer: a + b * c };
    } else if (pattern === "parenMul") {
      return { question: `(${a} + ${b}) × ${c} = ?`, answer: (a + b) * c };
    } else {
      return { question: `${a} − ${b} × ${c} = ?`, answer: a - b * c };
    }
  },

  // 6. Percentage discount word problem
  function percentDiscount(rng) {
    const price = randInt(rng, 10, 90);
    const pct = choice(rng, [10, 20, 25, 50]);
    const ans = round2(price * (1 - pct / 100));
    const items = ["shirt", "backpack", "video game", "pair of shoes", "book"];
    const item = choice(rng, items);
    return {
      question: `A ${item} costs $${price}. It's on sale for ${pct}% off. What is the sale price? (in dollars, e.g. 12.50)`,
      answer: ans,
      tolerance: 0.05,
    };
  },
];
