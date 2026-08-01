/* ======================================================
   Math Brush-Up — shared practice engine
   Handles: seeded daily problem sets, answer checking,
   UI wiring, emoji celebrations, progress + streaks.
   ====================================================== */

/* ---------- Seeded random helpers ---------- */

function hashStr(str) {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash = hash | 0;
  }
  return hash >>> 0;
}

// mulberry32 PRNG — deterministic, fast, good enough for this purpose
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeRng(seedString) {
  return mulberry32(hashStr(seedString));
}

function randInt(rng, min, max) {
  // inclusive of both ends
  return Math.floor(rng() * (max - min + 1)) + min;
}

function choice(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

// Formats a number as a trailing signed term for equation display,
// e.g. signedTerm(5) => " + 5", signedTerm(-3) => " − 3", signedTerm(0) => ""
function signedTerm(n) {
  if (n === 0) return "";
  return n > 0 ? ` + ${n}` : ` − ${Math.abs(n)}`;
}

/* ---------- Date helpers ---------- */

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* ---------- Answer parsing ---------- */

function parseUserNumber(raw) {
  if (raw == null) return NaN;
  const str = raw.trim();
  if (str === "") return NaN;

  // simple fraction like "3/4" or "-3/4"
  const fracMatch = str.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (fracMatch) {
    const num = parseInt(fracMatch[1], 10);
    const den = parseInt(fracMatch[2], 10);
    if (den === 0) return NaN;
    return num / den;
  }

  // strip a leading $ or trailing % just in case a kid types it
  const cleaned = str.replace(/^\$/, "").replace(/%$/, "");
  const val = parseFloat(cleaned);
  return val;
}

function isCorrectAnswer(userInput, correctAnswer, tolerance) {
  const tol = tolerance == null ? 0.01 : tolerance;
  const val = parseUserNumber(userInput);
  if (Number.isNaN(val)) return false;
  return Math.abs(val - correctAnswer) < tol;
}

/* ---------- Daily problem set generation ---------- */

function buildDailyProblems(kidKey, generators, count) {
  const seed = `${kidKey}-${todayStr()}`;
  const rng = makeRng(seed);
  const order = shuffle(rng, generators);
  const problems = [];
  for (let i = 0; i < count; i++) {
    const gen = order[i % order.length];
    problems.push(gen(rng));
  }
  return problems;
}

function buildBonusProblems(kidKey, generators, count) {
  // Not seeded by date — fresh random problems for "practice more"
  const seed = `${kidKey}-bonus-${Date.now()}-${Math.random()}`;
  const rng = makeRng(seed);
  const order = shuffle(rng, generators);
  const problems = [];
  for (let i = 0; i < count; i++) {
    const gen = order[i % order.length];
    problems.push(gen(rng));
  }
  return problems;
}

/* ---------- Emoji celebration ---------- */

const CELEBRATION_EMOJIS = ["🎉", "✨", "🌟", "🎊", "🥳", "😄", "👍", "🍀", "🎈", "💯", "🍭", "🦄", "🌈", "⭐"];

function burstEmojis() {
  const container = document.getElementById("emoji-burst");
  if (!container) return;
  const pieces = 46;
  for (let i = 0; i < pieces; i++) {
    const span = document.createElement("span");
    span.className = "emoji-piece";
    span.textContent = pickEmoji();
    const left = Math.random() * 100;
    const duration = 1.4 + Math.random() * 1.4;
    const delay = Math.random() * 0.5;
    const size = 1.4 + Math.random() * 1.6;
    span.style.left = `${left}vw`;
    span.style.fontSize = `${size}rem`;
    span.style.animationDuration = `${duration}s`;
    span.style.animationDelay = `${delay}s`;
    container.appendChild(span);
    setTimeout(() => span.remove(), (duration + delay) * 1000 + 200);
  }
}

// small helper because burstEmojis calls choice() oddly above; keep a clean version too
function pickEmoji() {
  return CELEBRATION_EMOJIS[Math.floor(Math.random() * CELEBRATION_EMOJIS.length)];
}

/* ---------- Progress storage ---------- */

function storageKeyProgress(kidKey) {
  return `mathBrushUp_${kidKey}_progress_${todayStr()}`;
}
function storageKeyStreak(kidKey) {
  return `mathBrushUp_${kidKey}_streak`;
}
function storageKeyLastCompleted(kidKey) {
  return `mathBrushUp_${kidKey}_lastCompleted`;
}

function loadProgress(kidKey) {
  try {
    const raw = localStorage.getItem(storageKeyProgress(kidKey));
    if (!raw) return { index: 0, correct: 0, completed: false };
    const parsed = JSON.parse(raw);
    if (typeof parsed.index !== "number") return { index: 0, correct: 0, completed: false };
    return parsed;
  } catch (e) {
    return { index: 0, correct: 0, completed: false };
  }
}

function saveProgress(kidKey, progress) {
  try {
    localStorage.setItem(storageKeyProgress(kidKey), JSON.stringify(progress));
  } catch (e) {
    /* ignore storage errors (e.g. private browsing) */
  }
}

function getStreak(kidKey) {
  try {
    return parseInt(localStorage.getItem(storageKeyStreak(kidKey)) || "0", 10);
  } catch (e) {
    return 0;
  }
}

function bumpStreakOnCompletion(kidKey) {
  try {
    const last = localStorage.getItem(storageKeyLastCompleted(kidKey));
    const today = todayStr();
    if (last === today) {
      return getStreak(kidKey); // already counted today
    }
    let streak = getStreak(kidKey);
    if (last === yesterdayStr()) {
      streak += 1;
    } else {
      streak = 1;
    }
    localStorage.setItem(storageKeyStreak(kidKey), String(streak));
    localStorage.setItem(storageKeyLastCompleted(kidKey), today);
    return streak;
  } catch (e) {
    return 1;
  }
}

/* ---------- Main practice controller ---------- */

function initPractice(config) {
  const { kidKey, kidName, generators, count } = config;
  const dailyProblems = buildDailyProblems(kidKey, generators, count);
  let progress = loadProgress(kidKey);
  // guard against stale progress referencing more problems than we have today
  if (progress.index > count) progress = { index: 0, correct: 0, completed: false };

  let currentProblems = dailyProblems;
  let mode = "daily"; // "daily" | "bonus"
  let wrongStreak = 0;

  const els = {
    progressFill: document.getElementById("progress-fill"),
    problemCount: document.getElementById("problem-count"),
    problemQuestion: document.getElementById("problem-question"),
    answerForm: document.getElementById("answer-form"),
    answerInput: document.getElementById("answer-input"),
    feedback: document.getElementById("feedback"),
    problemCard: document.getElementById("problem-card"),
    completeCard: document.getElementById("complete-card"),
    completeSub: document.getElementById("complete-sub"),
    moreBtn: document.getElementById("more-btn"),
    checkBtn: document.getElementById("check-btn"),
  };

  function renderProblem() {
    const idx = progress.index;
    const total = currentProblems.length;
    const problem = currentProblems[idx];
    window.__currentProblem = problem; // debug hook, harmless in production

    els.problemCount.textContent = mode === "daily"
      ? `Problem ${idx + 1} of ${total}`
      : `Bonus problem ${idx + 1} of ${total}`;
    els.problemQuestion.textContent = problem.question;
    els.feedback.textContent = "";
    els.feedback.className = "feedback";
    els.answerInput.value = "";
    els.answerInput.disabled = false;
    els.checkBtn.disabled = false;
    wrongStreak = 0;

    const pct = mode === "daily" ? Math.round((progress.correct / total) * 100) : 100;
    els.progressFill.style.width = `${pct}%`;

    els.problemCard.classList.remove("hidden");
    els.completeCard.classList.add("hidden");

    setTimeout(() => els.answerInput.focus(), 50);
  }

  function renderComplete() {
    els.problemCard.classList.add("hidden");
    els.completeCard.classList.remove("hidden");
    els.progressFill.style.width = "100%";

    if (mode === "daily") {
      const streak = bumpStreakOnCompletion(kidKey);
      els.completeSub.textContent = streak > 1
        ? `You finished today's set, ${kidName}! 🔥 ${streak}-day streak — come back tomorrow for more.`
        : `You finished today's set, ${kidName}! Come back tomorrow for a new set.`;
      els.moreBtn.textContent = "Practice more now";
      els.moreBtn.classList.remove("hidden");
    } else {
      els.completeSub.textContent = `Awesome bonus round, ${kidName}! Want another?`;
      els.moreBtn.textContent = "Give me more problems";
      els.moreBtn.classList.remove("hidden");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const idx = progress.index;
    const problem = currentProblems[idx];
    const userVal = els.answerInput.value;

    if (isCorrectAnswer(userVal, problem.answer, problem.tolerance)) {
      els.feedback.textContent = pickPraise();
      els.feedback.className = "feedback correct";
      els.answerInput.disabled = true;
      els.checkBtn.disabled = true;
      burstEmojis();

      progress.index += 1;
      if (mode === "daily") progress.correct += 1;
      if (mode === "daily") saveProgress(kidKey, progress);

      setTimeout(() => {
        if (progress.index >= currentProblems.length) {
          if (mode === "daily") progress.completed = true;
          if (mode === "daily") saveProgress(kidKey, progress);
          renderComplete();
        } else {
          renderProblem();
        }
      }, 1100);
    } else {
      wrongStreak += 1;
      els.feedback.textContent = wrongStreak >= 3
        ? "Not quite — take your time, you can do it! 💪"
        : "Not quite, try again!";
      els.feedback.className = "feedback wrong";
      els.problemCard.classList.remove("shake");
      // force reflow so the shake animation can replay
      void els.problemCard.offsetWidth;
      els.problemCard.classList.add("shake");
      els.answerInput.select();
    }
  }

  function pickPraise() {
    const options = ["Awesome! 🎉", "Nice work! ✨", "You got it! 🌟", "Correct! 🎊", "Great job! 🥳"];
    return options[Math.floor(Math.random() * options.length)];
  }

  function startBonusRound() {
    mode = "bonus";
    currentProblems = buildBonusProblems(kidKey, generators, count);
    progress = { index: 0, correct: 0, completed: false };
    renderProblem();
  }

  els.answerForm.addEventListener("submit", handleSubmit);
  els.moreBtn.addEventListener("click", startBonusRound);

  // Initial render
  if (progress.completed) {
    renderComplete();
  } else {
    renderProblem();
  }
}
