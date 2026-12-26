const questions = [
    { q: "Which CSS property controls space inside a border?", opts: ["margin", "padding", "gap", "outline"], ans: 1 },
    { q: "Which tag creates an unordered list?", opts: ["<ol>", "<ul>", "<li>", "<dl>"], ans: 1 },
    { q: "What does DOM stand for?", opts: ["Data Object Mode", "Document Object Model", "Display Order Map", "Doc Output"], ans: 1 },
    { q: "Which property wraps flex items?", opts: ["flex-flow", "flex-grow", "flex-wrap", "align-self"], ans: 2 },
    { q: "Which function stops setInterval?", opts: ["stopInterval", "clearInterval", "endTimer", "pause"], ans: 1 },
    { q: "Which unit is 1% of viewport height?", opts: ["em", "rem", "vh", "fr"], ans: 2 },
    { q: "Which property safely sets plain text?", opts: ["innerHTML", "textContent", "outerHTML", "write"], ans: 1 },
    { q: "Which HTTP code means Not Found?", opts: ["200", "301", "404", "500"], ans: 2 }
];

const emojis = {
    Faces: [{ e: "😀", n: "grin" }, { e: "😎", n: "cool" }, { e: "🥳", n: "party" }, { e: "🔥", n: "fire" }],
    Animals: [{ e: "🐶", n: "dog" }, { e: "🐱", n: "cat" }, { e: "🦊", n: "fox" }, { e: "🐼", n: "panda" }],
    Food: [{ e: "🍕", n: "pizza" }, { e: "🍔", n: "burger" }, { e: "☕", n: "coffee" }, { e: "🍩", n: "donut" }]
};

let idx = 0;
let score = 28;
let timeLeft = 15;
let timerId = null;
let locked = false;
let curCat = "Faces";

let boardData = [
    { name: "Priya", score: 96 },
    { name: "Tanmay", score: 88 },
    { name: "Karan", score: 74 },
    { name: "Meera", score: 61 },
    { name: "Dev", score: 50 }
];

const $ = (s) => document.querySelector(s);

function showScreen(id) {
    document.querySelectorAll(".screen").forEach((el) => el.classList.add("hidden"));
    $(id).classList.remove("hidden");
}

function loadQ() {
    clearInterval(timerId);
    locked = false;
    timeLeft = 15;
    const item = questions[idx];
    $("#q-count").textContent = `Q${idx + 1}/${questions.length}`;
    $("#q-text").textContent = item.q;
    $("#score-live").textContent = "Score: " + score;
    $("#options").textContent = "";

    item.opts.forEach((opt, i) => {
        const b = document.createElement("button");
        b.className = "opt-btn";
        b.dataset.i = i;
        b.textContent = `${i + 1}. ${opt}`;
        $("#options").appendChild(b);
    });

    updateTimerUI();
    timerId = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        if (timeLeft <= 0) handleAnswer(-1);
    }, 1000);
}

function updateTimerUI() {
    $("#timer-text").textContent = `Time left: ${timeLeft}s`;
    $("#timer-bar").style.width = (timeLeft / 15) * 100 + "%";
}

function handleAnswer(choice) {
    if (locked) return;
    locked = true;
    clearInterval(timerId);

    const right = questions[idx].ans;
    const btns = document.querySelectorAll(".opt-btn");
    if (choice === right) {
        score += 10 + timeLeft;
        btns[choice].classList.add("correct");
    } else {
        if (choice >= 0) btns[choice].classList.add("wrong");
        btns[right].classList.add("correct");
    }

    $("#score-live").textContent = "Score: " + score;
    setTimeout(() => {
        idx++;
        if (idx < questions.length) {
            loadQ();
        } else {
            showScreen("#result-screen");
            $("#final-score").textContent = "Final Score: " + score;
        }
    }, 1000);
}

function renderBoard(meName = "Tanmay") {
    const medals = ["1.", "2.", "3."];
    const top5 = [...boardData].sort((a, b) => b.score - a.score).slice(0, 5);
    $("#leaderboard").textContent = "";

    top5.forEach((p, i) => {
        const li = document.createElement("li");
        if (p.name === meName) li.className = "me";
        li.textContent = `${medals[i] || i + 1 + "."} ${p.name} - ${p.score}`;
        $("#leaderboard").appendChild(li);
    });
}

function renderEmojis() {
    const q = $("#emoji-search").value.trim().toLowerCase();
    const pool = q
        ? Object.values(emojis).flat().filter((x) => x.n.includes(q))
        : emojis[curCat];

    $("#emoji-grid").textContent = "";
    pool.forEach((x) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "emoji-item";
        b.textContent = x.e;
        b.addEventListener("click", () => {
            $("#player-name").value += " " + x.e;
        });
        $("#emoji-grid").appendChild(b);
    });
}

$("#options").addEventListener("click", (e) => {
    if (e.target.matches(".opt-btn")) {
        handleAnswer(Number(e.target.dataset.i));
    }
});

document.addEventListener("keydown", (e) => {
    if (!$("#quiz-screen").classList.contains("hidden") && ["1", "2", "3", "4"].includes(e.key)) {
        handleAnswer(Number(e.key) - 1);
    }
    if (e.key === "Escape") {
        $("#emoji-panel").classList.add("hidden");
    }
});

$("#start-btn").addEventListener("click", () => {
    idx = 0;
    score = 0;
    showScreen("#quiz-screen");
    loadQ();
});

$("#play-again").addEventListener("click", () => {
    idx = 0;
    score = 0;
    showScreen("#quiz-screen");
    loadQ();
});

$("#save-score").addEventListener("click", () => {
    const name = $("#player-name").value.trim() || "Tanmay";
    boardData.push({ name, score });
    renderBoard(name);
});

$("#emoji-toggle").addEventListener("click", (e) => {
    e.stopPropagation();
    $("#emoji-panel").classList.toggle("hidden");
});

$(".emoji-tabs").addEventListener("click", (e) => {
    if (!e.target.dataset.cat) return;
    curCat = e.target.dataset.cat;
    document.querySelectorAll(".emoji-tabs button").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    renderEmojis();
});

$("#emoji-search").addEventListener("input", renderEmojis);

renderBoard();
renderEmojis();
loadQ();
