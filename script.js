const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {
  // 1. Add or remove the "light-mode" class on <body>
  document.body.classList.toggle("light-mode");

  // 2. Check if light-mode is currently active and update the button icon
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.textContent = isLight ? "🌙" : "☀️";
});