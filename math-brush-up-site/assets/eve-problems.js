/* ======================================================
   Eve's problem generators (age 11 · grade 5-6 skills)
   Topics: multiplication, division, fractions (same
   denominator), decimals, word problems.
   Each generator takes an rng function and returns
   { question, answer, tolerance? }
   ====================================================== */

const EVE_GENERATORS = [

  // 1. Multiplication
  function multiplyFacts(rng) {
    const a = randInt(rng, 12, 89);
    const b = randInt(rng, 2, 9);
    return {
      question: `${a} × ${b} = ?`,
      answer: a * b,
    };
  },

  // 2. Division with no remainder
  function divideExact(rng) {
    const b = randInt(rng, 2, 9);
    const result = randInt(rng, 3, 20);
    const a = b * result;
    return {
      question: `${a} ÷ ${b} = ?`,
      answer: result,
    };
  },

  // 3. Fraction addition (same denominator)
  function fractionAdd(rng) {
    const d = choice(rng, [4, 5, 6, 8, 10, 12]);
    const n1 = randInt(rng, 1, d - 2);
    const n2 = randInt(rng, 1, d - 1 - n1);
    return {
      question: `${n1}/${d} + ${n2}/${d} = ?/${d}   (just type the top number)`,
      answer: n1 + n2,
    };
  },

  // 4. Decimal addition/subtraction (money-style)
  function decimalMoney(rng) {
    const a = randInt(rng, 150, 999) / 100;
    const b = randInt(rng, 50, 499) / 100;
    const isAdd = rng() > 0.5;
    if (isAdd) {
      return {
        question: `$${a.toFixed(2)} + $${b.toFixed(2)} = ? (in dollars, e.g. 4.25)`,
        answer: round2(a + b),
        tolerance: 0.005,
      };
    } else {
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      return {
        question: `$${big.toFixed(2)} − $${small.toFixed(2)} = ? (in dollars, e.g. 4.25)`,
        answer: round2(big - small),
        tolerance: 0.005,
      };
    }
  },

  // 5. Word problem — multiplication
  function wordMultiply(rng) {
    const packs = randInt(rng, 3, 12);
    const perPack = randInt(rng, 4, 15);
    const names = ["Eve", "Sam", "Maya", "Leo", "Ben", "Ava"];
    const items = ["stickers", "trading cards", "marbles", "crayons", "stamps", "beads"];
    const name = choice(rng, names);
    const item = choice(rng, items);
    return {
      question: `${name} has ${packs} packs of ${item} with ${perPack} in each pack. How many ${item} in total?`,
      answer: packs * perPack,
    };
  },

  // 6. Word problem — sharing / division
  function wordDivide(rng) {
    const friends = randInt(rng, 2, 8);
    const each = randInt(rng, 3, 15);
    const total = friends * each;
    const items = ["candies", "cookies", "pencils", "balloons", "cupcakes"];
    const item = choice(rng, items);
    return {
      question: `${total} ${item} are shared equally among ${friends} friends. How many ${item} does each friend get?`,
      answer: each,
    };
  },
];
