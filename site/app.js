(() => {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // ---------- Theme toggle ----------
  const root = document.documentElement;
  const btn = document.getElementById("themeBtn");
  const label = document.getElementById("themeLabel");

  const getTheme = () => root.getAttribute("data-theme") || "light";

  const syncThemeUI = () => {
    const t = getTheme();
    if (label) label.textContent = t === "dark" ? "Dark" : "Light";
    if (btn) btn.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
  };

  const setTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    syncThemeUI();
  };

  if (btn) {
    btn.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      setTheme(next);
    });
  }

  syncThemeUI();

  // ---------- Parallax + smooth motion ----------
  const orbs = Array.from(document.querySelectorAll(".orb"));
  if (!orbs.length || prefersReduced) return;

  let targetX = 0,
    targetY = 0;
  let currentX = 0,
    currentY = 0;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const setTargetsFromPointer = (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx; // -1..1
    const dy = (e.clientY - cy) / cy; // -1..1
    targetX = clamp(dx * 18, -18, 18);
    targetY = clamp(dy * 14, -14, 14);
  };

  const setTargetsFromScroll = () => {
    const y = window.scrollY || 0;
    const drift = clamp((y / 600) * 10, -10, 10);
    targetY += drift * 0.15;
  };

  const tick = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    for (const orb of orbs) {
      const depth = parseFloat(orb.dataset.depth || "0.15");
      orb.style.setProperty("--tx", (currentX * depth).toFixed(2) + "px");
      orb.style.setProperty("--ty", (currentY * depth).toFixed(2) + "px");
    }

    requestAnimationFrame(tick);
  };

  window.addEventListener("mousemove", setTargetsFromPointer, {
    passive: true,
  });
  window.addEventListener("scroll", setTargetsFromScroll, { passive: true });
  requestAnimationFrame(tick);
})();
