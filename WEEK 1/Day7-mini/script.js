const toggleBtn = document.getElementById("toggle");
const grid = document.getElementById("videoGrid");

/* ===== VIDEO DATA ===== */
const videos = [
  "JavaScript in 15 Minutes",
  "CSS Grid Mastery",
  "Build a YouTube Clone",
  "Frontend Engineer Roadmap",
  "Dark Mode UI Design",
  "Flexbox Explained",
  "React vs Vanilla JS",
  "Responsive Web Design",
  "UI Engineering Tips",
  "Web Dev Projects"
];

/* ===== RENDER VIDEOS ===== */
videos.forEach(title => {
  const div = document.createElement("div");
  div.className = "video";
  div.innerHTML = `
    <div class="thumbnail"></div>
    <div class="title">${title}</div>
    <div class="channel">Code Channel • 1M views</div>
  `;
  grid.appendChild(div);
});

/* ===== LIVE THEME TOGGLE ===== */
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});
