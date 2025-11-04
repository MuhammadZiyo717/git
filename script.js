document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeBtn = document.getElementById("theme-toggle");
  const exploreBtn = document.getElementById("exploreBtn");

  // 🌙 Dark/Light Mode
  if (localStorage.getItem("theme") === "dark") body.classList.add("dark");
  themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
    themeBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
  });

  // 🚀 Scroll
  exploreBtn.addEventListener("click", () => document.getElementById("portfolio").scrollIntoView({behavior:"smooth"}));

  // 💼 Portfolio
  const portfolio = [
    { title: "3D Sayt", desc: "Three.js bilan 3D modellar" },
    { title: "AI Chat", desc: "Sun’iy intellekt chat simulyatori" },
    { title: "Portfolio v3", desc: "React asosida" },
  ];
  const portfolioGrid = document.getElementById("portfolioGrid");
  portfolio.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
    portfolioGrid.appendChild(div);
  });

  // 📰 Blog
  const blogs = [
    { title: "JavaScript 2025 yangiliklari", text: "Eng yangi texnologiyalar haqida" },
    { title: "AI bilan dizayn", text: "AI yordamida dizayn jarayoni" },
  ];
  const blogGrid = document.getElementById("blogGrid");
  blogs.forEach(b => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${b.title}</h3><p>${b.text}</p>`;
    blogGrid.appendChild(div);
  });

  // 🌦 Ob-havo
  document.getElementById("getWeather").addEventListener("click", async () => {
    const city = document.getElementById("weatherCity").value;
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=41.3&longitude=69.2&current_weather=true`);
    const data = await res.json();
    document.getElementById("weatherResult").textContent = `Havo: ${data.current_weather.temperature}°C, shamol: ${data.current_weather.windspeed} km/h`;
  });

  // 💱 Valyuta konvertori
  document.getElementById("convertCurrency").addEventListener("click", async () => {
    const usd = parseFloat(document.getElementById("usd").value);
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();
    const uzs = (usd * data.rates.UZS).toFixed(2);
    document.getElementById("currencyResult").textContent = `${usd} USD = ${uzs} UZS`;
  });

  // 📅 Kalendar
  const cal = document.getElementById("calendar");
  const now = new Date();
  cal.textContent = now.toDateString();

  // 🤖 AI yordamchi
  const aiMessages = document.getElementById("aiMessages");
  const aiInput = document.getElementById("aiInput");
  document.getElementById("askAI").addEventListener("click", () => {
    const q = aiInput.value.trim();
    if (!q) return;
    addMsg(q, "user");
    setTimeout(() => {
      addMsg("Bu demo AI: Siz dedingiz — " + q, "bot");
    }, 800);
    aiInput.value = "";
  });
  function addMsg(text, type) {
    const div = document.createElement("div");
    div.className = `message ${type}`;
    div.textContent = text;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  // 🎮 Catch the Box
  const box = document.getElementById("box");
  const gameArea = document.getElementById("gameArea");
  let score = 0;
  box.addEventListener("click", () => {
    score++;
    document.getElementById("score").textContent = score;
    moveBox();
  });
  function moveBox() {
    const x = Math.random() * (gameArea.clientWidth - 40);
    const y = Math.random() * (gameArea.clientHeight - 40);
    box.style.left = x + "px";
    box.style.top = y + "px";
  }
  setInterval(moveBox, 2000);

  // 📬 Aloqa formasi
  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("formMsg").textContent = "Xabaringiz yuborildi ✅";
    e.target.reset();
  });
});
