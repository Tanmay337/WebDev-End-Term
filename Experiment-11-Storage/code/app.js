const TODO_KEY = "tanmay-todo:v1";
const LB_KEY = "tanmay-quiz:v1";
const PLAYER_KEY = "tanmay-player:v1";
const THEME_KEY = "tanmay-theme:v1";
const TTL = 10 * 60 * 1000;

function load(key, fallback = []) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
        console.warn("Corrupted storage for", key, err);
        return fallback;
    }
}

function save(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (err) {
        console.warn("Storage save failed:", err);
    }
}

const $ = (s) => document.querySelector(s);

$("#theme-btn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
});

let todos = load(TODO_KEY, [
    { id: 1, text: "Save tasks in localStorage", done: true },
    { id: 2, text: "Test reload persistence", done: false }
]);

function renderTodos() {
    $("#todo-list").textContent = "";
    todos.forEach((t) => {
        const li = document.createElement("li");
        if (t.done) li.className = "done";
        li.textContent = t.text;
        li.addEventListener("click", () => {
            t.done = !t.done;
            save(TODO_KEY, todos);
            renderTodos();
        });
        $("#todo-list").appendChild(li);
    });
}

$("#todo-form").addEventListener("submit", (e) => {
    e.preventDefault();
    todos.push({ id: Date.now(), text: $("#todo-inp").value.trim(), done: false });
    $("#todo-inp").value = "";
    save(TODO_KEY, todos);
    renderTodos();
});

window.addEventListener("storage", (e) => {
    if (e.key === TODO_KEY) {
        todos = load(TODO_KEY, []);
        renderTodos();
    }
});

renderTodos();

let scores = load(LB_KEY, [
    { name: "Tanmay", score: 132 },
    { name: "Priya", score: 118 },
    { name: "Karan", score: 95 }
]);

$("#p-name").value = localStorage.getItem(PLAYER_KEY) || "Tanmay";

function renderLB() {
    $("#lb-list").textContent = "";
    [...scores].sort((a, b) => b.score - a.score).slice(0, 5).forEach((s) => {
        const li = document.createElement("li");
        li.textContent = `${s.name} - ${s.score}`;
        $("#lb-list").appendChild(li);
    });
}

$("#score-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#p-name").value.trim();
    localStorage.setItem(PLAYER_KEY, name);
    scores.push({ name, score: Number($("#p-score").value) });
    save(LB_KEY, scores);
    renderLB();
});

$("#reset-lb").addEventListener("click", () => {
    if (!confirm("Delete all saved scores?")) return;
    scores = [];
    localStorage.removeItem(LB_KEY);
    renderLB();
});

renderLB();

let savedCalls = 0;

async function checkWeather(city) {
    const key = "tanmay-weather:" + city.toLowerCase();
    const cached = load(key, null);

    if (cached && Date.now() - cached.time < TTL) {
        savedCalls++;
        $("#w-out").textContent = `${cached.label} (cached)`;
        $("#cache-hits").textContent = `Network requests saved: ${savedCalls}`;
        return;
    }

    const g = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)).json();
    if (!g.results || !g.results.length) {
        $("#w-out").textContent = "City not found";
        return;
    }

    const { latitude, longitude, name } = g.results[0];
    const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`)).json();
    const label = `${name}: ${w.current.temperature_2m} C`;
    save(key, { label, time: Date.now() });
    $("#w-out").textContent = label + " (live)";
}

$("#w-form").addEventListener("submit", (e) => {
    e.preventDefault();
    checkWeather($("#w-city").value.trim());
});

checkWeather("Jaipur");
