const typeColors = {
    electric: "#fef9c3",
    fire: "#ffedd5",
    water: "#dbeafe",
    grass: "#dcfce7",
    psychic: "#fce7f3",
    normal: "#f1f5f9"
};

const $ = (s) => document.querySelector(s);
let page = 0;

function showPoke(p) {
    const card = $("#poke-card");
    card.style.background = typeColors[p.types[0].type.name] || "#f8fafc";
    card.textContent = "";

    const img = document.createElement("img");
    img.src = p.sprites.other["official-artwork"].front_default || p.sprites.front_default;

    const h = document.createElement("h2");
    h.textContent = `${p.name} #${p.id} (${p.types.map((t) => t.type.name).join(", ")})`;
    card.append(img, h);

    p.stats.forEach((s) => {
        const row = document.createElement("div");
        row.className = "stat-row";

        const lbl = document.createElement("span");
        lbl.textContent = s.stat.name;

        const bg = document.createElement("div");
        bg.className = "stat-bg";

        const fill = document.createElement("div");
        fill.className = "stat-fill";
        fill.style.width = Math.round((s.base_stat / 255) * 100) + "%";

        const val = document.createElement("span");
        val.textContent = s.base_stat;

        bg.appendChild(fill);
        row.append(lbl, bg, val);
        card.appendChild(row);
    });
    card.classList.remove("hidden");
}

async function searchPoke(raw) {
    const name = raw.trim().toLowerCase();
    if (!name) return;
    $("#poke-err").classList.add("hidden");
    $("#poke-spinner").classList.remove("hidden");

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`);
        if (res.status === 404) throw new Error("Pokemon not found");
        if (!res.ok) throw new Error("Something went wrong");
        showPoke(await res.json());
    } catch (err) {
        $("#poke-card").classList.add("hidden");
        $("#poke-err").textContent = err.message;
        $("#poke-err").classList.remove("hidden");
    } finally {
        $("#poke-spinner").classList.add("hidden");
    }
}

async function loadBrowse() {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=12&offset=${page * 12}`);
    const list = (await res.json()).results;
    const details = await Promise.all(list.map((p) => fetch(p.url).then((r) => r.json())));

    $("#poke-grid").textContent = "";
    details.forEach((p) => {
        const d = document.createElement("div");
        d.className = "mini";
        const img = document.createElement("img");
        img.src = p.sprites.front_default;
        const nm = document.createElement("div");
        nm.textContent = p.name;
        d.append(img, nm);
        d.addEventListener("click", () => showPoke(p));
        $("#poke-grid").appendChild(d);
    });

    $("#prev-btn").disabled = page === 0;
    $("#page-label").textContent = "Page " + (page + 1);
}

function weatherText(code) {
    if (code === 0) return "Clear sky";
    if (code <= 3) return "Cloudy";
    if (code <= 48) return "Fog";
    if (code <= 67) return "Rain";
    if (code <= 77) return "Snow";
    return "Thunderstorm";
}

async function searchWeather(city) {
    $("#w-err").classList.add("hidden");
    $("#w-result").classList.add("hidden");
    if (!city) {
        $("#w-err").textContent = "Please enter a city name.";
        $("#w-err").classList.remove("hidden");
        return;
    }

    $("#w-spinner").classList.remove("hidden");
    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
        const geo = await geoRes.json();
        if (!geo.results || !geo.results.length) throw new Error("City not found.");

        const { latitude, longitude, name, country } = geo.results[0];
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
        const w = await (await fetch(url)).json();

        $("#w-city").textContent = `${name}, ${country}`;
        $("#w-now").textContent = `${w.current.temperature_2m} C`;
        $("#w-desc").textContent = `${weatherText(w.current.weather_code)} | Wind ${w.current.wind_speed_10m} km/h`;

        $("#w-forecast").textContent = "";
        w.daily.time.forEach((d, i) => {
            const day = new Date(d).toLocaleDateString("en-US", { weekday: "short" });
            const card = document.createElement("div");
            card.className = "day-card";
            card.textContent = `${day} ${Math.round(w.daily.temperature_2m_max[i])}/${Math.round(w.daily.temperature_2m_min[i])}`;
            $("#w-forecast").appendChild(card);
        });
        $("#w-result").classList.remove("hidden");
    } catch (err) {
        $("#w-err").textContent = navigator.onLine ? err.message : "No internet connection.";
        $("#w-err").classList.remove("hidden");
    } finally {
        $("#w-spinner").classList.add("hidden");
    }
}

$("#poke-form").addEventListener("submit", (e) => {
    e.preventDefault();
    searchPoke($("#poke-input").value);
});

$("#prev-btn").addEventListener("click", () => {
    if (page > 0) {
        page--;
        loadBrowse();
    }
});

$("#next-btn").addEventListener("click", () => {
    page++;
    loadBrowse();
});

$("#weather-form").addEventListener("submit", (e) => {
    e.preventDefault();
    searchWeather($("#city-input").value.trim());
});

searchPoke("pikachu");
loadBrowse();
searchWeather("Jaipur");
