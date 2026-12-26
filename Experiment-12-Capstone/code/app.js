const CHAT_KEY = "tanmay-chat:v1";
const $ = (s) => document.querySelector(s);

let tasks = JSON.parse(localStorage.getItem("tanmay-p9-tasks:v1") || "null") || [
    "Deploy capstone on Vercel",
    "Test serverless /api/chat route",
    "Prepare WebDev lab printouts"
];

let history = JSON.parse(localStorage.getItem(CHAT_KEY) || "null") || [
    { role: "user", text: "How should I plan my tasks today?" },
    { role: "bot", text: "Start by deploying your capstone, then verify the serverless API endpoint and finish your printouts." }
];

function renderTasks() {
    $("#task-list").textContent = "";
    tasks.forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        $("#task-list").appendChild(li);
    });
}

$("#task-form").addEventListener("submit", (e) => {
    e.preventDefault();
    tasks.push($("#task-inp").value.trim());
    $("#task-inp").value = "";
    localStorage.setItem("tanmay-p9-tasks:v1", JSON.stringify(tasks));
    renderTasks();
});

renderTasks();

function addBubble(role, text) {
    const div = document.createElement("div");
    div.className = "msg " + role;
    div.textContent = text;
    $("#chat-msgs").appendChild(div);
    $("#chat-msgs").scrollTop = $("#chat-msgs").scrollHeight;
    return div;
}

history.forEach((m) => addBubble(m.role, m.text));

$("#chat-fab").addEventListener("click", () => {
    $("#chat-panel").classList.toggle("hidden");
});

$("#clear-chat").addEventListener("click", () => {
    history = [];
    localStorage.removeItem(CHAT_KEY);
    $("#chat-msgs").textContent = "";
});

$("#chat-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = $("#chat-input").value.trim();
    if (!text) return;

    $("#chat-input").value = "";
    addBubble("user", text);
    history.push({ role: "user", text });

    const sendBtn = $("#chat-send");
    sendBtn.disabled = true;
    const typing = addBubble("bot", "typing...");

    try {
        const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: text, tasks })
        });
        const data = await res.json();
        const reply = res.ok ? data.reply : (data.error || "Assistant unavailable.");
        typing.textContent = reply;
        history.push({ role: "bot", text: reply });
        localStorage.setItem(CHAT_KEY, JSON.stringify(history));
    } catch {
        typing.textContent = "Could not reach server. Try again.";
    } finally {
        sendBtn.disabled = false;
    }
});
