JSA.project({
  id: 'l10-9',
  title: 'Weather App (API)',
  emoji: '🌦️',
  difficulty: 'Advanced',
  story: 'Is it shorts weather in Sydney? Is it snowing in Oslo? Your app is about to find out — for real! You will connect your page to a live weather service on the internet, ask it questions in code, and turn its answers into a friendly weather card. No made-up numbers this time: this is real data from real weather stations and forecasts.',
  objective: 'Build "Weather Finder": type any city, and the app asks the free Open-Meteo **API** where that city is, then asks for its live weather. It shows the temperature, wind, today\'s high and low, a weather emoji and description, and a 7-day forecast. It handles loading, unknown cities, server problems and no internet with clear messages. It practises fetch, async/await, response.ok, try/catch/finally, JSON objects and arrays, and DOM updates.',
  concepts: ['what an API is', 'fetch()', 'async / await', 'response.ok and status codes', 'try / catch / finally', 'encodeURIComponent()', 'objects as lookup tables', 'forms and preventDefault()'],
  requirements: [
    'The user types a city and presses **Search** or **Enter**; an empty box shows a friendly warning instead of searching.',
    'The city name is sent to the geocoding API using `encodeURIComponent`, and the first result\'s latitude and longitude are used to ask the forecast API for the weather.',
    'While waiting, a loading message is shown and the Search button is disabled.',
    'The weather card shows the place name and country, current temperature, wind speed, today\'s high and low, and an emoji + description from the `weather_code`.',
    'A 7-day forecast shows each day\'s name with its high and low temperatures.',
    'If the city does not exist (no `results` in the reply), the app says so politely.',
    'If the server answers with an error (`response.ok` is false) or the internet is not working, a clear message is shown and the app does not crash.'
  ],
  steps: [
    {
      title: 'Step 1 — Meet the API (and grab the elements)',
      text: 'An **API** (Application Programming Interface) is a menu of questions one program can ask another program. Think of a restaurant: you do not walk into the kitchen — you order from the **menu** (the URL), the waiter takes it to the **kitchen** (the server), and brings back your **dish** (data, usually as JSON). Open-Meteo is free and needs no key. Try it now: paste this URL into a **new browser tab** and look at the JSON that comes back. Then change `London` to your own town. After that, grab all the elements from the starter HTML with `getElementById`.',
      code: `https://geocoding-api.open-meteo.com/v1/search?name=London&count=1`
    },
    {
      title: 'Step 2 — Turn weather codes into emoji and words',
      text: 'The forecast API describes the weather with a number called `weather_code` (an international standard: 0 = clear sky, 63 = rain, 95 = thunderstorm…). The starter gives you `WEATHER_CODES`, an object used as a **lookup table**: the code is the key, and the value is an object with an emoji and some words. Write `describeWeather(code)`: if the code is in the table, return its entry; if not, return a safe "unknown" object so the app never shows `undefined`.',
      code: `function describeWeather(code) {
  const info = WEATHER_CODES[code];
  if (info) {
    return info;
  }
  return { emoji: "🌡️", text: "Unknown weather" };
}`
    },
    {
      title: 'Step 3 — A helper for status messages',
      text: 'The app talks to the user through one status line: "Loading…", "City not found", "No internet" and so on. Write `showStatus(text, type)`. It sets the text, resets the class to just `status`, then adds the type (`loading`, `error` or `success`) so the CSS can colour it. Using `textContent` keeps it safe even when the message includes what the user typed.',
      code: `function showStatus(text, type) {
  statusText.textContent = text;
  statusText.className = "status";
  if (type) {
    statusText.classList.add(type);
  }
}`
    },
    {
      title: 'Step 4 — fetchJSON: fetch with friendly errors',
      text: 'Three different things can go wrong when you ask a server for data:\n- **No connection at all** (offline, Wi-Fi down): `fetch` itself throws an error.\n- **The server answers "no"** (e.g. status 404 or 500): `fetch` does NOT throw! It gives you a `response` whose `ok` property is `false`. You must check it yourself.\n- **The answer is not valid JSON**: `response.json()` throws.\nWrite one helper that handles all three. It catches each confusing built-in error and **throws its own friendly one** with `throw new Error("…")`.',
      code: `async function fetchJSON(url) {
  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error("📡 Could not connect. Check your internet connection and try again.");
  }
  if (!response.ok) {
    throw new Error(\`😕 The weather service had a problem (error \${response.status}). Please try again later.\`);
  }
  try {
    return await response.json();
  } catch (error) {
    throw new Error("😕 The weather service sent back something we could not read.");
  }
}`
    },
    {
      title: 'Step 5 — City name → place (geocoding)',
      text: 'Turning a place name into map coordinates is called **geocoding**. Build the URL with a template literal. City names can contain spaces and special letters (`New York`, `São Paulo`), which are not allowed in a URL as they are — `encodeURIComponent()` makes them safe (`New York` becomes `New%20York`). When the API cannot find a place, its reply simply has **no `results` property**. So check for that and return `null` to mean "not found".',
      code: `async function getPlace(city) {
  const url = \`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(city)}&count=1\`;
  const data = await fetchJSON(url);
  if (!data.results || data.results.length === 0) {
    return null;
  }
  return data.results[0]; // { name, country, latitude, longitude, ... }
}`
    },
    {
      title: 'Step 6 — Coordinates → weather',
      text: 'Now ask the forecast API. The URL lists exactly what we want: `current` values (temperature, wind speed, weather code) and `daily` values (highest and lowest temperatures). `timezone=auto` makes the days match the city\'s own local time. Building the URL from small strings joined with `+` keeps it readable.',
      code: `async function getWeather(latitude, longitude) {
  const url = "https://api.open-meteo.com/v1/forecast" +
    \`?latitude=\${latitude}&longitude=\${longitude}\` +
    "&current=temperature_2m,wind_speed_10m,weather_code" +
    "&daily=temperature_2m_max,temperature_2m_min" +
    "&timezone=auto";
  const data = await fetchJSON(url);
  return data;
}`
    },
    {
      title: 'Step 7 — Show the weather card',
      text: 'The reply is a big object. The parts we need are `weather.current` (an object: `temperature_2m`, `wind_speed_10m`, `weather_code`) and `weather.daily` (an object of **arrays**, one value per day: `time`, `temperature_2m_max`, `temperature_2m_min`). Index `0` is today. Round the numbers with `Math.round`, look up the emoji with `describeWeather`, fill in the card and remove its `hidden` class. Show the country too, if the API gave one.',
      code: `const now = weather.current;
const today = describeWeather(now.weather_code);
weatherEmoji.textContent = today.emoji;
temperature.textContent = formatTemp(now.temperature_2m);
high.textContent = formatTemp(weather.daily.temperature_2m_max[0]);`
    },
    {
      title: 'Step 8 — The 7-day forecast',
      text: '`daily.time` is an array of dates as text, like `"2026-12-11"`. Loop over it with `forEach((dateText, index) => …)` — the same `index` finds that day\'s high and low in the other two arrays. To turn a date into a short day name, make a `Date` at **midday** (`"2026-12-11T12:00"`) — using midday means the day cannot slip to yesterday in a different time zone — then use `toLocaleDateString("en-GB", { weekday: "short" })` to get `"Fri"`. Call the first day "Today".',
      code: `function dayName(dateText) {
  const date = new Date(\`\${dateText}T12:00\`);
  return date.toLocaleDateString("en-GB", { weekday: "short" });
}`
    },
    {
      title: 'Step 9 — The main search: loading, try / catch / finally',
      text: 'This `async` function runs the whole journey. **Before** waiting: set `isLoading`, disable the button, show "⏳ Looking up…". **Inside `try`**: get the place; if it is `null`, show "city not found" and `return`; otherwise get the weather and show it. **In `catch`**: show the friendly error message from `fetchJSON`. **In `finally`**: re-enable the button. `finally` *always* runs — after success, after an error, and even after a `return` — so the button can never get stuck disabled.',
      code: `try {
  const place = await getPlace(city);
  if (place === null) {
    showStatus(\`🤔 We couldn't find a place called "\${city}". Check the spelling and try again.\`, "error");
    return;
  }
  const weather = await getWeather(place.latitude, place.longitude);
  showWeather(place, weather);
} catch (error) {
  showStatus(error.message, "error");
} finally {
  isLoading = false;
  searchBtn.disabled = false;
}`
    },
    {
      title: 'Step 10 — Listen for the form',
      text: 'The input and button are inside a `<form>`. A form fires a **submit** event both when the button is clicked *and* when Enter is pressed in the box — one listener handles both. By default a form reloads the page when submitted, so call `event.preventDefault()` first to stop that. Then guard against searching twice at once, trim the text, warn if it is empty, and finally call `searchWeather(city)`.',
      code: `searchForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  if (isLoading) {
    return;
  }
  const city = cityInput.value.trim();
  if (city === "") {
    showStatus("✋ Please type a city name first.", "error");
    return;
  }
  searchWeather(city);
});`
    },
    {
      title: 'Step 11 — Test every path',
      text: 'A good developer tests the **unhappy** paths too:\n- A normal city: `London`, `Tokyo`, `Nairobi`.\n- A name with a space or accent: `New York`, `São Paulo`.\n- Nonsense: `Xqzzyplop` → "couldn\'t find" message.\n- An empty box, and a box with only spaces.\n- No internet: turn Wi-Fi off (or choose **Offline** in your browser\'s DevTools Network tab) and search → the "Could not connect" message.\n- Click Search many times quickly — only one search should run.'
    }
  ],
  starter: {
    html: `<main class="weather-app">
  <h1>🌦️ Weather Finder</h1>
  <p class="subtitle">Live weather for any city in the world</p>

  <form id="search-form" class="search">
    <input id="city-input" type="text" placeholder="Type a city, e.g. Nairobi" autocomplete="off" maxlength="60">
    <button id="search-btn" type="submit">Search</button>
  </form>

  <p id="status" class="status">Type a city name and press Search.</p>

  <section id="weather-card" class="card hidden">
    <h2 id="place-name">City, Country</h2>
    <div class="now">
      <span id="weather-emoji" class="big-emoji">☀️</span>
      <div>
        <p id="temperature" class="temp">0°C</p>
        <p id="description" class="description">Clear sky</p>
      </div>
    </div>
    <div class="details">
      <div class="detail"><span>💨 Wind</span><strong id="wind">0 km/h</strong></div>
      <div class="detail"><span>🔺 High today</span><strong id="high">0°C</strong></div>
      <div class="detail"><span>🔻 Low today</span><strong id="low">0°C</strong></div>
    </div>
    <h3>Next 7 days</h3>
    <ul id="forecast" class="forecast"></ul>
  </section>

  <p class="credit">Weather data by Open-Meteo.com</p>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 16px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #0f172a;
  background: linear-gradient(180deg, #38bdf8, #a5f3fc);
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.weather-app { width: 100%; max-width: 540px; }
h1 { margin: 0; text-align: center; font-size: 2rem; color: #ffffff; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.2); }
.subtitle { margin: 4px 0 18px; text-align: center; color: #f0f9ff; }
.search { display: flex; gap: 8px; }
#city-input {
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  font-size: 1rem;
  border: 3px solid transparent;
  border-radius: 999px;
  outline: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
#city-input:focus { border-color: #0369a1; }
#search-btn {
  padding: 12px 22px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: #0369a1;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}
#search-btn:hover { background: #075985; }
#search-btn:disabled { background: #94a3b8; cursor: wait; }
.status { min-height: 1.4em; margin: 14px 0; text-align: center; font-weight: bold; color: #0c4a6e; }
.status.error { padding: 10px 14px; color: #991b1b; background: #fee2e2; border-radius: 12px; }
.status.success { color: #065f46; }
.hidden { display: none !important; }
.card {
  padding: 24px;
  background: rgba(255, 255, 255, 0.93);
  border-radius: 24px;
  box-shadow: 0 14px 34px rgba(12, 74, 110, 0.25);
}
.card h2 { margin: 0 0 8px; font-size: 1.4rem; }
.now { display: flex; align-items: center; gap: 18px; }
.big-emoji { font-size: 4.5rem; line-height: 1; }
.temp { margin: 0; font-size: 3rem; font-weight: bold; }
.description { margin: 0; font-size: 1.1rem; color: #475569; }
.details { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 18px 0; }
.detail { padding: 10px; text-align: center; background: #f0f9ff; border-radius: 14px; }
.detail span { display: block; font-size: 0.85rem; color: #475569; }
.detail strong { font-size: 1.15rem; }
.card h3 { margin: 0 0 10px; font-size: 1rem; color: #0369a1; }
.forecast { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin: 0; padding: 0; list-style: none; }
.forecast li { padding: 8px 4px; text-align: center; font-size: 0.85rem; background: #e0f2fe; border-radius: 12px; }
.forecast .day { display: block; margin-bottom: 4px; font-weight: bold; }
.forecast .max { display: block; color: #b91c1c; }
.forecast .min { display: block; color: #1d4ed8; }
.credit { margin-top: 16px; text-align: center; font-size: 0.8rem; color: #0c4a6e; }
@media (max-width: 480px) {
  .details { grid-template-columns: 1fr; }
  .forecast { grid-template-columns: repeat(4, 1fr); }
}`,
    js: `// 🌦️ Weather Finder — starter
// Each TODO number matches a step in the lesson.

// TODO 1: Grab the elements: search-form, city-input, search-btn, status,
// weather-card, place-name, weather-emoji, temperature, description,
// wind, high, low, forecast


// TODO 2: Weather codes -> emoji + words. The lookup table is done for you.
const WEATHER_CODES = {
  0: { emoji: "☀️", text: "Clear sky" },
  1: { emoji: "🌤️", text: "Mainly clear" },
  2: { emoji: "⛅", text: "Partly cloudy" },
  3: { emoji: "☁️", text: "Overcast" },
  45: { emoji: "🌫️", text: "Fog" },
  48: { emoji: "🌫️", text: "Freezing fog" },
  51: { emoji: "🌦️", text: "Light drizzle" },
  53: { emoji: "🌦️", text: "Drizzle" },
  55: { emoji: "🌧️", text: "Heavy drizzle" },
  56: { emoji: "🌧️", text: "Freezing drizzle" },
  57: { emoji: "🌧️", text: "Heavy freezing drizzle" },
  61: { emoji: "🌦️", text: "Light rain" },
  63: { emoji: "🌧️", text: "Rain" },
  65: { emoji: "🌧️", text: "Heavy rain" },
  66: { emoji: "🌧️", text: "Freezing rain" },
  67: { emoji: "🌧️", text: "Heavy freezing rain" },
  71: { emoji: "🌨️", text: "Light snow" },
  73: { emoji: "🌨️", text: "Snow" },
  75: { emoji: "❄️", text: "Heavy snow" },
  77: { emoji: "🌨️", text: "Snow grains" },
  80: { emoji: "🌦️", text: "Light showers" },
  81: { emoji: "🌧️", text: "Showers" },
  82: { emoji: "⛈️", text: "Violent showers" },
  85: { emoji: "🌨️", text: "Snow showers" },
  86: { emoji: "❄️", text: "Heavy snow showers" },
  95: { emoji: "⛈️", text: "Thunderstorm" },
  96: { emoji: "⛈️", text: "Thunderstorm with hail" },
  99: { emoji: "⛈️", text: "Thunderstorm with heavy hail" }
};

function describeWeather(code) {
  // return the entry for this code, or { emoji: "🌡️", text: "Unknown weather" }
}

// TODO 3: Show a message in the status line ("loading", "error" or "success")
function showStatus(text, type) {
}

// TODO 4: Fetch a URL and return its JSON — with friendly error messages
async function fetchJSON(url) {
}

// TODO 5: City name -> first place found (or null). Use encodeURIComponent!
async function getPlace(city) {
}

// TODO 6: Latitude + longitude -> weather data
async function getWeather(latitude, longitude) {
}

// TODO 7: Fill in the weather card and show it
function showWeather(place, weather) {
}

// TODO 8: The 7-day forecast
function dayName(dateText) {
}

function showForecast(daily) {
}

// TODO 9: The main search — loading state + try / catch / finally
let isLoading = false;

async function searchWeather(city) {
}

// TODO 10: Listen for the form's "submit" event (works for the button AND Enter)
`
  },
  hints: [
    'Before writing any JavaScript, paste the API URLs into a browser tab. Seeing the real JSON makes it much easier to know which property names to use.',
    'Log the data! `console.log(data)` right after each `fetchJSON` shows you the exact shape of the reply.',
    'If you see `[object Promise]` or `undefined`, you probably forgot an `await` — and remember, `await` only works inside an `async` function.',
    'Property names must match the API exactly, including underscores: `temperature_2m`, `wind_speed_10m`, `weather_code`.',
    'If the page flashes and your text disappears when you press Search, you forgot `event.preventDefault()` in the submit listener.',
    'If a nonsense city crashes the app with "Cannot read properties of undefined (reading \'0\')", check for a missing `results` property before using `data.results[0]`.'
  ],
  solution: {
    html: `<main class="weather-app">
  <h1>🌦️ Weather Finder</h1>
  <p class="subtitle">Live weather for any city in the world</p>

  <form id="search-form" class="search">
    <input id="city-input" type="text" placeholder="Type a city, e.g. Nairobi" autocomplete="off" maxlength="60">
    <button id="search-btn" type="submit">Search</button>
  </form>

  <p id="status" class="status">Type a city name and press Search.</p>

  <section id="weather-card" class="card hidden">
    <h2 id="place-name">City, Country</h2>
    <div class="now">
      <span id="weather-emoji" class="big-emoji">☀️</span>
      <div>
        <p id="temperature" class="temp">0°C</p>
        <p id="description" class="description">Clear sky</p>
      </div>
    </div>
    <div class="details">
      <div class="detail"><span>💨 Wind</span><strong id="wind">0 km/h</strong></div>
      <div class="detail"><span>🔺 High today</span><strong id="high">0°C</strong></div>
      <div class="detail"><span>🔻 Low today</span><strong id="low">0°C</strong></div>
    </div>
    <h3>Next 7 days</h3>
    <ul id="forecast" class="forecast"></ul>
  </section>

  <p class="credit">Weather data by Open-Meteo.com</p>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 16px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #0f172a;
  background: linear-gradient(180deg, #38bdf8, #a5f3fc);
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.weather-app { width: 100%; max-width: 540px; }
h1 { margin: 0; text-align: center; font-size: 2rem; color: #ffffff; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.2); }
.subtitle { margin: 4px 0 18px; text-align: center; color: #f0f9ff; }
.search { display: flex; gap: 8px; }
#city-input {
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  font-size: 1rem;
  border: 3px solid transparent;
  border-radius: 999px;
  outline: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
#city-input:focus { border-color: #0369a1; }
#search-btn {
  padding: 12px 22px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: #0369a1;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}
#search-btn:hover { background: #075985; }
#search-btn:disabled { background: #94a3b8; cursor: wait; }
.status { min-height: 1.4em; margin: 14px 0; text-align: center; font-weight: bold; color: #0c4a6e; }
.status.error { padding: 10px 14px; color: #991b1b; background: #fee2e2; border-radius: 12px; }
.status.success { color: #065f46; }
.hidden { display: none !important; }
.card {
  padding: 24px;
  background: rgba(255, 255, 255, 0.93);
  border-radius: 24px;
  box-shadow: 0 14px 34px rgba(12, 74, 110, 0.25);
}
.card h2 { margin: 0 0 8px; font-size: 1.4rem; }
.now { display: flex; align-items: center; gap: 18px; }
.big-emoji { font-size: 4.5rem; line-height: 1; }
.temp { margin: 0; font-size: 3rem; font-weight: bold; }
.description { margin: 0; font-size: 1.1rem; color: #475569; }
.details { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 18px 0; }
.detail { padding: 10px; text-align: center; background: #f0f9ff; border-radius: 14px; }
.detail span { display: block; font-size: 0.85rem; color: #475569; }
.detail strong { font-size: 1.15rem; }
.card h3 { margin: 0 0 10px; font-size: 1rem; color: #0369a1; }
.forecast { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin: 0; padding: 0; list-style: none; }
.forecast li { padding: 8px 4px; text-align: center; font-size: 0.85rem; background: #e0f2fe; border-radius: 12px; }
.forecast .day { display: block; margin-bottom: 4px; font-weight: bold; }
.forecast .max { display: block; color: #b91c1c; }
.forecast .min { display: block; color: #1d4ed8; }
.credit { margin-top: 16px; text-align: center; font-size: 0.8rem; color: #0c4a6e; }
@media (max-width: 480px) {
  .details { grid-template-columns: 1fr; }
  .forecast { grid-template-columns: repeat(4, 1fr); }
}`,
    js: `// 🌦️ Weather Finder — live weather from the free Open-Meteo API (no key needed)

// ---------- 1. Grab the elements ----------
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const weatherCard = document.getElementById("weather-card");
const placeName = document.getElementById("place-name");
const weatherEmoji = document.getElementById("weather-emoji");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const wind = document.getElementById("wind");
const high = document.getElementById("high");
const low = document.getElementById("low");
const forecastList = document.getElementById("forecast");

// ---------- 2. Weather codes -> emoji + words ----------
const WEATHER_CODES = {
  0: { emoji: "☀️", text: "Clear sky" },
  1: { emoji: "🌤️", text: "Mainly clear" },
  2: { emoji: "⛅", text: "Partly cloudy" },
  3: { emoji: "☁️", text: "Overcast" },
  45: { emoji: "🌫️", text: "Fog" },
  48: { emoji: "🌫️", text: "Freezing fog" },
  51: { emoji: "🌦️", text: "Light drizzle" },
  53: { emoji: "🌦️", text: "Drizzle" },
  55: { emoji: "🌧️", text: "Heavy drizzle" },
  56: { emoji: "🌧️", text: "Freezing drizzle" },
  57: { emoji: "🌧️", text: "Heavy freezing drizzle" },
  61: { emoji: "🌦️", text: "Light rain" },
  63: { emoji: "🌧️", text: "Rain" },
  65: { emoji: "🌧️", text: "Heavy rain" },
  66: { emoji: "🌧️", text: "Freezing rain" },
  67: { emoji: "🌧️", text: "Heavy freezing rain" },
  71: { emoji: "🌨️", text: "Light snow" },
  73: { emoji: "🌨️", text: "Snow" },
  75: { emoji: "❄️", text: "Heavy snow" },
  77: { emoji: "🌨️", text: "Snow grains" },
  80: { emoji: "🌦️", text: "Light showers" },
  81: { emoji: "🌧️", text: "Showers" },
  82: { emoji: "⛈️", text: "Violent showers" },
  85: { emoji: "🌨️", text: "Snow showers" },
  86: { emoji: "❄️", text: "Heavy snow showers" },
  95: { emoji: "⛈️", text: "Thunderstorm" },
  96: { emoji: "⛈️", text: "Thunderstorm with hail" },
  99: { emoji: "⛈️", text: "Thunderstorm with heavy hail" }
};

function describeWeather(code) {
  const info = WEATHER_CODES[code];
  if (info) {
    return info;
  }
  return { emoji: "🌡️", text: "Unknown weather" };
}

// ---------- 3. Status messages ----------
function showStatus(text, type) {
  statusText.textContent = text;
  statusText.className = "status";
  if (type) {
    statusText.classList.add(type); // "loading", "error" or "success"
  }
}

// ---------- 4. Fetch JSON with friendly errors ----------
async function fetchJSON(url) {
  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    // fetch only throws when it cannot reach the server at all
    throw new Error("📡 Could not connect. Check your internet connection and try again.");
  }

  // the server answered, but maybe with an error code like 404 or 500
  if (!response.ok) {
    throw new Error(\`😕 The weather service had a problem (error \${response.status}). Please try again later.\`);
  }

  try {
    return await response.json();
  } catch (error) {
    throw new Error("😕 The weather service sent back something we could not read.");
  }
}

// ---------- 5. City name -> place (geocoding) ----------
async function getPlace(city) {
  const url = \`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(city)}&count=1\`;
  const data = await fetchJSON(url);
  // when nothing matches, the reply has no "results" at all
  if (!data.results || data.results.length === 0) {
    return null;
  }
  return data.results[0];
}

// ---------- 6. Coordinates -> weather ----------
async function getWeather(latitude, longitude) {
  const url = "https://api.open-meteo.com/v1/forecast" +
    \`?latitude=\${latitude}&longitude=\${longitude}\` +
    "&current=temperature_2m,wind_speed_10m,weather_code" +
    "&daily=temperature_2m_max,temperature_2m_min" +
    "&timezone=auto";
  const data = await fetchJSON(url);
  return data;
}

// ---------- 7. Show the weather card ----------
function formatTemp(value) {
  return \`\${Math.round(value)}°C\`;
}

function showWeather(place, weather) {
  const now = weather.current;
  const today = describeWeather(now.weather_code);

  let name = place.name;
  if (place.country) {
    name = \`\${place.name}, \${place.country}\`;
  }

  placeName.textContent = name;
  weatherEmoji.textContent = today.emoji;
  temperature.textContent = formatTemp(now.temperature_2m);
  description.textContent = today.text;
  wind.textContent = \`\${Math.round(now.wind_speed_10m)} km/h\`;
  high.textContent = formatTemp(weather.daily.temperature_2m_max[0]);
  low.textContent = formatTemp(weather.daily.temperature_2m_min[0]);

  showForecast(weather.daily);
  weatherCard.classList.remove("hidden");
}

// ---------- 8. The 7-day forecast ----------
function dayName(dateText) {
  // midday, so the day can never slip into yesterday because of time zones
  const date = new Date(\`\${dateText}T12:00\`);
  return date.toLocaleDateString("en-GB", { weekday: "short" });
}

function showForecast(daily) {
  forecastList.innerHTML = "";
  daily.time.forEach((dateText, index) => {
    let label = dayName(dateText);
    if (index === 0) {
      label = "Today";
    }

    const item = document.createElement("li");
    const day = document.createElement("span");
    day.className = "day";
    day.textContent = label;

    const max = document.createElement("span");
    max.className = "max";
    max.textContent = \`\${Math.round(daily.temperature_2m_max[index])}°\`;

    const min = document.createElement("span");
    min.className = "min";
    min.textContent = \`\${Math.round(daily.temperature_2m_min[index])}°\`;

    item.appendChild(day);
    item.appendChild(max);
    item.appendChild(min);
    forecastList.appendChild(item);
  });
}

// ---------- 9. The main search ----------
let isLoading = false;

async function searchWeather(city) {
  isLoading = true;
  searchBtn.disabled = true;
  weatherCard.classList.add("hidden");
  showStatus(\`⏳ Looking up the weather in \${city}...\`, "loading");

  try {
    const place = await getPlace(city);
    if (place === null) {
      showStatus(\`🤔 We couldn't find a place called "\${city}". Check the spelling and try again.\`, "error");
      return; // finally still runs!
    }
    const weather = await getWeather(place.latitude, place.longitude);
    showWeather(place, weather);
    showStatus(\`✅ Live weather for \${place.name}\`, "success");
  } catch (error) {
    console.error(error);
    showStatus(error.message, "error");
  } finally {
    // runs after success, after an error, and after return
    isLoading = false;
    searchBtn.disabled = false;
  }
}

// ---------- 10. The form (button click OR Enter) ----------
searchForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  if (isLoading) {
    return; // a search is already running
  }
  const city = cityInput.value.trim();
  if (city === "") {
    showStatus("✋ Please type a city name first.", "error");
    cityInput.focus();
    return;
  }
  searchWeather(city);
});`,
    output: 'A sky-blue page with a search box. Typing "Tokyo" and pressing Enter shows "⏳ Looking up the weather in Tokyo..." for a moment, then a white card: "Tokyo, Japan", a weather emoji such as ⛅ with the live temperature (for example 9°C) and "Partly cloudy", the wind speed, today\'s high and low, and a row of 7 days (Today, then the next day names) with highs in red and lows in blue. "Xqzzyplop" gives "🤔 We couldn\'t find a place called "Xqzzyplop"…", an empty box gives "✋ Please type a city name first." and with no internet you see "📡 Could not connect…". Real values change with the live weather.'
  },
  explanation: [
    {
      title: 'Two APIs, one journey',
      text: 'The forecast API needs **coordinates**, but people type **names**. So the app makes two requests, one after the other:\n- **Geocoding:** "Where is Tokyo?" → `latitude: 35.6895, longitude: 139.69171`.\n- **Forecast:** "What is the weather at 35.6895, 139.69171?" → temperatures, wind and a weather code.\nBecause the second question needs the first answer, each `await` makes the code wait for its reply before moving on. `async/await` lets this read like a normal top-to-bottom story, even though each step takes time.',
      code: `const place = await getPlace(city);
const weather = await getWeather(place.latitude, place.longitude);
showWeather(place, weather);`
    },
    {
      title: 'Three kinds of failure, three friendly messages',
      text: '`fetchJSON` is the app\'s safety net. If the network is down, `fetch` throws — we catch it and throw a clear "📡 Could not connect" error instead. If the server replies with a status like 404 or 500, `fetch` does *not* throw, so we check `response.ok` ourselves. If the reply is not valid JSON, `response.json()` throws, and we replace that with our own message too. Every error travels up to the single `catch` in `searchWeather`, which shows `error.message` in the status line.',
      code: `if (!response.ok) {
  throw new Error(\`😕 The weather service had a problem (error \${response.status}). Please try again later.\`);
}`
    },
    {
      title: '"City not found" is not an error',
      text: 'When you search for nonsense, the geocoding API still replies happily (status 200) — it just leaves out the `results` property. That is a normal answer, not a broken one, so instead of throwing we return `null` and let `searchWeather` show a polite message. Checking `!data.results` **before** reading `data.results[0]` is what stops the crash "Cannot read properties of undefined".',
      code: `if (!data.results || data.results.length === 0) {
  return null;
}`
    },
    {
      title: 'Loading state and finally',
      text: 'While waiting, the app shows "⏳ Looking up…" and disables the button, and `isLoading` stops a second search starting (Enter could still submit the form). The `finally` block switches everything back. `finally` runs no matter how the `try` ended — success, a thrown error, or the early `return` for "not found" — so the button can never be left greyed out.',
      code: `} finally {
  isLoading = false;
  searchBtn.disabled = false;
}`
    },
    {
      title: 'Reading the weather reply',
      text: '`weather.current` is an object with single values for **right now**. `weather.daily` is an object of **parallel arrays** — position 0 in every array is today, position 1 is tomorrow, and so on. That is why `showForecast` loops over `daily.time` and uses the same `index` to read the high and low. The weather code is looked up in the `WEATHER_CODES` object; `describeWeather` returns a fallback so an unexpected code shows "Unknown weather" instead of crashing.',
      code: `daily.time.forEach((dateText, index) => {
  const highToday = daily.temperature_2m_max[index];
  const lowToday = daily.temperature_2m_min[index];
});`
    },
    {
      title: 'Safe URLs and safe text',
      text: '`encodeURIComponent` turns characters that would break a URL into safe codes: a space becomes `%20`, `&` becomes `%26`. Without it, a city like `Trinidad & Tobago` would cut the URL in half at the `&`. On the page, every piece of text — including the city name the user typed — goes in with `textContent`, so nothing typed can ever be run as HTML.',
      code: `encodeURIComponent("New York"); // "New%20York"`
    }
  ],
  mistakes: [
    {
      title: 'Forgetting await',
      wrong: `const response = fetch(url);
const data = response.json();`,
      right: `const response = await fetch(url);
const data = await response.json();`,
      why: '`fetch` returns a **Promise** — an "I.O.U." for a response that has not arrived yet. Without `await`, `response` is the Promise itself, which has no `.json()` method, so you get an error. Both `fetch` and `response.json()` need `await`, inside an `async` function.'
    },
    {
      title: 'Thinking fetch throws for 404 or 500',
      wrong: `try {
  const response = await fetch(url);
  const data = await response.json();
} catch (error) {
  showStatus("Something went wrong", "error");
}`,
      right: `const response = await fetch(url);
if (!response.ok) {
  throw new Error(\`Server error \${response.status}\`);
}
const data = await response.json();`,
      why: '`fetch` only throws when it cannot reach the server at all. A server that answers "404 Not Found" still counts as an answer, so the code carries on with bad data. Always check `response.ok`.'
    },
    {
      title: 'Using results[0] without checking',
      wrong: `const data = await fetchJSON(url);
const place = data.results[0];`,
      right: `const data = await fetchJSON(url);
if (!data.results || data.results.length === 0) {
  return null;
}
const place = data.results[0];`,
      why: 'For an unknown city, the API leaves out `results`, so `data.results` is `undefined` and `undefined[0]` crashes with "Cannot read properties of undefined (reading \'0\')". Check first.'
    },
    {
      title: 'Putting the city straight into the URL',
      wrong: `const url = \`https://geocoding-api.open-meteo.com/v1/search?name=\${city}&count=1\`;`,
      right: `const url = \`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(city)}&count=1\`;`,
      why: 'Spaces, `&`, `#` and `?` have special meanings in URLs. `encodeURIComponent` turns them into safe codes so the API receives exactly what the user typed.'
    },
    {
      title: 'Forgetting preventDefault on the form',
      wrong: `searchForm.addEventListener("submit", () => {
  searchWeather(cityInput.value.trim());
});`,
      right: `searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchWeather(cityInput.value.trim());
});`,
      why: 'Submitting a form normally reloads the page, wiping everything before the weather can arrive. `event.preventDefault()` cancels that default behaviour so JavaScript stays in charge.'
    }
  ],
  teacher: {
    overview: 'This is the first project that talks to a **real server**. The big ideas: (1) an API is a menu of questions programs can ask each other; (2) network code is *slow and unreliable*, so we use async/await to wait and try/catch to handle failure; (3) `fetch` only throws for network failures — HTTP errors must be checked with `response.ok`; (4) "not found" is a normal answer, not an error. Plan 2 sessions: exploring the API and getting one city\'s temperature on screen; then the card, forecast and all the error paths. Note: Open-Meteo is free for non-commercial use and needs no key, but it has fair-use limits — never call it in a loop.',
    script: [
      'Unplugged: role-play the restaurant. You are the kitchen (server), one student is the waiter (fetch), the other is the customer (our app). The customer writes an order on a slip: "weather, latitude 51.5, longitude -0.13". The waiter walks it over; the kitchen writes back a "JSON" note. Then play it again with "kitchen closed" (server error) and "waiter can\'t find the kitchen" (no internet).',
      'Open the geocoding URL from Step 1 in a browser tab together. Ask: "What is the latitude of London?" Let them change the city in the URL. Then search for nonsense and ask: "What is missing now?" (results).',
      'Paste the forecast URL with London\'s coordinates. Find `current.temperature_2m` together. Point out `daily` is an object of arrays and ask which index is tomorrow (1).',
      'Build Steps 2–4. Explain `throw new Error("…")` as "raising a red flag with a message on it" that the nearest `catch` will pick up.',
      'Build Steps 5–7 and get the first real temperature on screen. Celebrate — this is live data from the real world!',
      'Add the loading state and `finally` (Step 9). Ask: "What happens to the button if we forget `finally` and the city is not found?" (It stays disabled for ever.)',
      'Test the unhappy paths together: nonsense city, empty box, and then turn the Wi-Fi off (or use DevTools → Network → Offline). Make them predict each message before running.',
      'Finish with the mini quiz. Ask each student to explain to you, without code, what happens between pressing Enter and seeing the emoji.'
    ],
    questionsToAsk: [
      'What is an API, in your own words? (A set of questions/requests one program can send to another program, which sends data back.)',
      'Why do we need two requests? (The forecast API needs latitude and longitude, so we first turn the city name into coordinates.)',
      'If the server replies with status 500, does `fetch` throw? (No — it returns a response with `ok` false, so we must check `response.ok`.)',
      'What does `encodeURIComponent("New York")` return, and why do we need it? ("New%20York" — spaces and symbols are not allowed in URLs as they are.)',
      'When does the `finally` block run? (Always — after success, after an error, and even after a `return` inside `try`.)'
    ],
    watchFor: [
      'Missing `await` (they see `[object Promise]` or "response.json is not a function").',
      'Using `await` outside an `async` function — a syntax error.',
      'Misspelling API property names (`temperature2m`, `windspeed_10m`). Encourage copying names from the real JSON.',
      'Believing that try/catch alone handles HTTP errors (it does not without the `response.ok` check).',
      'Students hammering the API with fast repeated clicks — use it to explain why the button is disabled while loading.'
    ],
    explorerTips: 'Begin with the milestone: hard-code London\'s coordinates, fetch only `current=temperature_2m`, and show one number on the page. Use the restaurant role-play again whenever async/await feels confusing. Provide the `fetchJSON` helper ready-made and focus on reading the JSON and putting values on the page. Add geocoding as a second "level", and leave the forecast row as a bonus.',
    challengerTips: 'Ask them to write `fetchJSON` from the three bullet points alone. Then stretch: add a °C/°F switch (the API accepts `&temperature_unit=fahrenheit`), add `weather_code` to the `daily` list to show an emoji for each day, or use `count=5` and let the user choose between places with the same name (there is more than one Paris!). Discuss why the API key-free design is convenient but why many APIs need keys.'
  },
  explorer: {
    note: '**Milestone version:** skip the city search at first. Use London\'s coordinates (`latitude=51.51&longitude=-0.13`) in the forecast URL with just `current=temperature_2m`, and show the temperature when a button is clicked. Once that works, add the weather code emoji, then the city search (geocoding), and finally the loading and error messages.'
  },
  challenger: {
    note: '**Stretch feature — remember and switch units:** save the last city searched in localStorage and search it automatically when the page opens. Then add a °C / °F toggle button: add `&temperature_unit=fahrenheit` to the forecast URL when °F is chosen, change the `°C` labels to match, save the choice in localStorage, and search again when the toggle is clicked.'
  },
  extensions: [
    'Save the last city in localStorage and load its weather when the page opens.',
    'Add `weather_code` to the `daily` list in the URL and show an emoji for each day of the forecast.',
    'Change the page\'s background colour to match the weather: sunny yellow, rainy grey, snowy white.',
    'Show humidity too: add `relative_humidity_2m` to the `current` list and display it as a percentage.',
    'Use `count=5` and show a list of matching places to choose from (Paris, France or Paris, Texas?).',
    'Add "favourite cities" buttons, saved in localStorage, that fetch the weather with one click.'
  ],
  quiz: [
    {
      q: 'What does `encodeURIComponent("New York")` return?',
      options: ['"New York"', '"New%20York"', '"NewYork"', '"new-york"'],
      answer: 1,
      hint: 'Spaces are not allowed in URLs, so they are replaced by a special code.',
      explain: 'A space is encoded as `%20`, giving `"New%20York"`. This keeps the URL valid and makes the API receive exactly the city the user typed.'
    },
    {
      q: 'The server replies with status 404. What happens at `const response = await fetch(url);`?',
      options: ['fetch throws an error straight away', 'The page reloads', 'fetch gives back a response whose `ok` is false', 'The browser shows a pop-up'],
      answer: 2,
      hint: 'A 404 is still an answer from the server.',
      explain: '`fetch` only throws when it cannot reach the server. For a 404 it gives back a normal response with `ok: false` and `status: 404`, so we must check `response.ok` ourselves.'
    },
    {
      q: 'You search the geocoding API for a city that does not exist. What do you get back?',
      options: ['A reply with no `results` property', 'An error with status 500', 'The weather for London', 'An empty web page'],
      answer: 0,
      hint: 'Remember what we check before using `data.results[0]`.',
      explain: 'The API replies normally (status 200) but leaves out `results`. That is why the app checks `!data.results` and returns `null` for "not found".'
    },
    {
      q: 'When does the `finally` block run?',
      code: `try {
  // ...
} catch (error) {
  // ...
} finally {
  searchBtn.disabled = false;
}`,
      options: ['Only when there is an error', 'Only when there is no error', 'Never, if `try` contains a `return`', 'Always — after success, after an error, and after a return'],
      answer: 3,
      hint: 'It is the "clean-up" block.',
      explain: '`finally` always runs once the try/catch is finished, however it finished. That makes it perfect for clean-up like re-enabling the Search button.'
    },
    {
      q: 'What does this print?',
      code: `const CODES = { 0: "☀️", 3: "☁️", 63: "🌧️" };
function emojiFor(code) {
  if (CODES[code]) {
    return CODES[code];
  }
  return "🌡️";
}
console.log(emojiFor(63), emojiFor(4));`,
      options: ['🌧️ undefined', '🌧️ ☁️', '🌧️ 🌡️', 'An error'],
      answer: 2,
      hint: 'Is there a key `4` in the object? What does the function do if there is not?',
      explain: '`CODES[63]` is "🌧️". `CODES[4]` is `undefined`, which is falsy, so the function returns the fallback "🌡️". A fallback stops unknown codes from showing `undefined`.'
    }
  ],
  flashcards: [
    { front: 'What is an API?', back: 'A "menu" of requests one program can send to another (often a server) to get data back, usually as JSON.' },
    { front: 'When does `fetch` throw?', back: 'Only when it cannot reach the server (e.g. no internet). For HTTP errors like 404, check `response.ok`.' },
    { front: 'Why `encodeURIComponent`?', back: 'It makes text safe to put in a URL: spaces become `%20`, `&` becomes `%26`, and so on.' },
    { front: 'What is `finally` for?', back: 'Clean-up code that must always run after try/catch — success, error or return.' }
  ],
  summary: [
    'An **API** lets your code ask another program questions over the internet; Open-Meteo answers with JSON.',
    'The app makes **two requests**: city name → coordinates (geocoding), then coordinates → weather.',
    '`async/await` waits for slow network replies; `fetch` must be awaited, and so must `response.json()`.',
    'Handle every failure: **no internet** (fetch throws), **server errors** (check `response.ok`), **not found** (no `results`).',
    'A loading message, a disabled button and `finally` make the app feel calm and impossible to break by clicking twice.'
  ]
});
