# Experiment 10 (Practical 7) — Public REST APIs (PokeAPI & Open-Meteo) (Viva Notes)
**Student:** Tanmay Gupta | **Project:** Tanmay PokeDex & Weather API

## Step 0: JSON Fields & Endpoint Inspection
- **PokeAPI fields used:** `name`, `id`, `types[].type.name`, `sprites.other["official-artwork"].front_default`, `sprites.front_default`, and `stats[]` (`stat.name`, `base_stat`).
- **Open-Meteo fields used:** Geocoding (`results[0].latitude`, `longitude`, `name`, `country`) and Forecast (`current.temperature_2m`, `wind_speed_10m`, `weather_code`, `daily.time`, `temperature_2m_max`, `temperature_2m_min`).
- **Observed HTTP responses (live check):**
  - `pokeapi.co/api/v2/pokemon/pikachu` — Status `200`, Size `350,806 B` (~`343 KB`), Time `~0.62 s`
  - `geocoding-api.open-meteo.com/v1/search?name=Jaipur&count=1` — Status `200`, Size `378 B`, Time `~0.94 s`
  - `api.open-meteo.com/v1/forecast?latitude=26.92&longitude=75.79&...` — Status `200`, Size `412 B`, Time `~1.07 s`

## Parallel vs. Sequential Fetching
Fetching 12 Pokémon details sequentially with a `for...of` `await` loop waits for each round-trip to finish before starting the next (~1.5–2.5s total). Using `Promise.all()` fires all 12 requests concurrently so total load time equals roughly the single slowest request (~200–400ms).

## Viva Questions & Answers

### 1. What does `await` do, and why must the function be marked `async`?
`await` pauses execution inside that function until a Promise resolves (or rejects) without freezing the browser's main thread. JavaScript requires the enclosing function to be declared `async` so it knows to return a Promise and handle suspended execution cleanly.

### 2. Why do you need to check `response.ok`?
`fetch()` only rejects its Promise on network failures (like being offline), not on HTTP error statuses such as `404 Not Found` or `500 Server Error`. Checking `response.ok` (or `response.status`) ensures we catch bad HTTP responses before calling `response.json()`.

### 3. What is the Network tab showing you?
DevTools' Network tab displays every HTTP request the page makes—including the exact URL, HTTP status code (`200`, `404`), payload size, timing waterfall (showing parallel vs. sequential requests), and raw JSON response body.
