/* ---------- Card data ---------- */
const SUITS = [
  { sym: "♠", red: false }, { sym: "♥", red: true },
  { sym: "♦", red: true },  { sym: "♣", red: false }
];
const RANKS = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"]; // index + 2 = value (A = 14)

function buildDeck() {
  const deck = [];
  for (const suit of SUITS) {
    RANKS.forEach((rank, i) => deck.push({ rank, value: i + 2, sym: suit.sym, red: suit.red }));
  }
  return deck;
}

// Fisher-Yates shuffle
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- State ---------- */
let deck, current, score, streak, best = 0, lives, busy;

/* ---------- DOM ---------- */
const $ = id => document.getElementById(id);
const currentCard = $("currentCard"), nextCard = $("nextCard");
const currentFront = $("currentFront"), nextFront = $("nextFront");
const msg = $("msg"), higherBtn = $("higherBtn"), lowerBtn = $("lowerBtn");

try { best = Number(localStorage.getItem("hol-best")) || 0; } catch (e) { best = 0; }

function faceHTML(c) {
  const corner = `${c.rank}<br>${c.sym}`;
  return `<span class="corner tl">${corner}</span><span class="pip">${c.sym}</span><span class="corner br">${corner}</span>`;
}

function showFace(el, c) {
  el.innerHTML = faceHTML(c);
  el.classList.toggle("red", c.red);
}

function updateStats() {
  $("score").textContent = score;
  $("streak").textContent = streak;
  $("best").textContent = best;
  $("lives").textContent = "♥".repeat(lives) || "–";
  $("left").textContent = deck.length;
}

function say(text, kind) {
  msg.textContent = text;
  msg.className = "msg" + (kind ? " " + kind : "");
}

function setButtons(enabled) {
  higherBtn.disabled = lowerBtn.disabled = !enabled;
}

/* ---------- Game flow ---------- */
function startGame() {
  deck = shuffle(buildDeck());
  current = deck.pop();
  score = 0; streak = 0; lives = 3; busy = false;
  showFace(currentFront, current);
  nextCard.classList.add("reset");
  nextCard.classList.remove("flipped");
  void nextCard.offsetWidth;            // force reflow so the reset is instant
  nextCard.classList.remove("reset");
  $("over").classList.remove("show");
  say("Make your guess.");
  setButtons(true);
  updateStats();
}

function guess(direction) {
  if (busy) return;
  busy = true;
  setButtons(false);

  const next = deck.pop();
  showFace(nextFront, next);
  nextCard.classList.add("flipped");     // flip animation

  setTimeout(() => {
    const diff = next.value - current.value;
    if (diff === 0) {
      say("Same rank – no change. Draw again.");
    } else if ((direction === "higher") === (diff > 0)) {
      streak++;
      score += 10 + (streak - 1) * 5;    // streak bonus
      if (score > best) {
        best = score;
        try { localStorage.setItem("hol-best", best); } catch (e) {}
      }
      say(`Correct! +${10 + (streak - 1) * 5} points.`, "good");
    } else {
      streak = 0;
      lives--;
      say(`Wrong – it was ${next.rank}${next.sym}.`, "bad");
    }
    updateStats();
  }, 750);

  setTimeout(() => {
    // Move the revealed card into the "current" slot
    current = next;
    showFace(currentFront, current);
    nextCard.classList.add("reset");
    nextCard.classList.remove("flipped");
    void nextCard.offsetWidth;
    nextCard.classList.remove("reset");

    if (lives === 0) return endGame(false);
    if (deck.length === 0) return endGame(true);
    busy = false;
    setButtons(true);
  }, 1700);
}

function endGame(cleared) {
  $("overTitle").textContent = cleared ? "Deck cleared!" : "Game over";
  $("overText").textContent = (cleared ? "You made it through all 52 cards. " : "You ran out of lives. ") +
    `Final score: ${score}. Best: ${best}.`;
  $("over").classList.add("show");
  $("againBtn").focus();
}

/* ---------- Events ---------- */
higherBtn.addEventListener("click", () => guess("higher"));
lowerBtn.addEventListener("click", () => guess("lower"));
$("againBtn").addEventListener("click", startGame);
document.addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  if (k === "arrowup" || k === "h") guess("higher");
  if (k === "arrowdown" || k === "l") guess("lower");
});

startGame();
