let tasks = [
    { id: 1, text: "Finish Flexbox and Grid labs", done: true },
    { id: 2, text: "Read about event delegation", done: false },
    { id: 3, text: "Build sticky notes board", done: false }
];

let currentFilter = "all";
const listEl = document.querySelector("#todo-list");
const leftEl = document.querySelector("#tasks-left");

function render() {
    listEl.textContent = "";
    const shown = tasks.filter((t) => {
        if (currentFilter === "done") return t.done;
        if (currentFilter === "active") return !t.done;
        return true;
    });

    shown.forEach((task) => {
        const li = document.createElement("li");
        li.className = "todo-item" + (task.done ? " done" : "");
        li.dataset.id = task.id;

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = task.done;

        const span = document.createElement("span");
        span.textContent = task.text;

        const del = document.createElement("button");
        del.className = "del-btn";
        del.textContent = "X";

        li.append(cb, span, del);
        listEl.appendChild(li);
    });

    const remaining = tasks.filter((t) => !t.done).length;
    leftEl.textContent = remaining + " tasks left";
}

document.querySelector("#todo-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.querySelector("#todo-input");
    const text = inp.value.trim();
    if (!text) return;
    tasks.push({ id: Date.now(), text, done: false });
    inp.value = "";
    render();
});

listEl.addEventListener("click", (e) => {
    const li = e.target.closest(".todo-item");
    if (!li) return;
    const id = Number(li.dataset.id);

    if (e.target.matches('input[type="checkbox"]')) {
        tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    } else if (e.target.matches(".del-btn")) {
        tasks = tasks.filter((t) => t.id !== id);
    }
    render();
});

document.querySelector(".filters").addEventListener("click", (e) => {
    if (!e.target.matches(".filter-btn")) return;
    currentFilter = e.target.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
    });
    e.target.classList.add("active");
    render();
});

document.querySelector("#clear-done").addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.done);
    render();
});

render();

const board = document.querySelector("#board");
const pastels = ["#fef08a", "#bfdbfe", "#fbcfe8", "#bbf7d0", "#fed7aa"];
let topZ = 1;
let activeNote = null;
let offX = 0;
let offY = 0;

function addSticky(msg = "Click to edit note", x = 30, y = 30) {
    const note = document.createElement("div");
    note.className = "note";
    note.style.background = pastels[topZ % pastels.length];
    note.style.transform = `rotate(${(Math.random() * 6 - 3).toFixed(1)}deg)`;
    note.style.left = x + "px";
    note.style.top = y + "px";
    note.style.zIndex = ++topZ;

    const del = document.createElement("button");
    del.className = "note-del";
    del.textContent = "X";
    del.addEventListener("click", () => note.remove());

    const body = document.createElement("div");
    body.className = "note-body";
    body.contentEditable = "true";
    body.textContent = msg;

    note.addEventListener("mousedown", (e) => {
        note.style.zIndex = ++topZ;
        if (e.target === body || e.target === del) return;
        activeNote = note;
        offX = e.clientX - note.offsetLeft;
        offY = e.clientY - note.offsetTop;
    });

    note.append(del, body);
    board.appendChild(note);
}

document.addEventListener("mousemove", (e) => {
    if (!activeNote) return;
    activeNote.style.left = e.clientX - offX + "px";
    activeNote.style.top = e.clientY - offY + "px";
});

document.addEventListener("mouseup", () => {
    activeNote = null;
});

document.querySelector("#add-note").addEventListener("click", () => {
    addSticky("New sticky note", 60 + topZ * 25, 40 + topZ * 15);
});

addSticky("Buy practical notebook", 40, 35);
addSticky("Submit Experiment 8", 260, 65);
addSticky("Revise DOM events", 480, 40);
