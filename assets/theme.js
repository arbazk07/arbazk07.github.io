/* Two-state color-scheme override synced with <meta name="color-scheme"> */
(function () {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const btn = document.getElementById("theme-toggle");
  if (!meta || !btn) return;

  function systemDark() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function currentScheme() {
    if (meta.content === "dark" || meta.content === "light") return meta.content;
    return systemDark() ? "dark" : "light";
  }

  function syncLabel() {
    const rendered = currentScheme();
    const next = rendered === "dark" ? "light" : "dark";
    btn.textContent = rendered === "dark" ? "Light theme" : "Dark theme";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  btn.addEventListener("click", function () {
    const target = currentScheme() === "dark" ? "light" : "dark";
    const sys = systemDark() ? "dark" : "light";
    if (target === sys) {
      try { localStorage.removeItem("color-scheme"); } catch (_) {}
      meta.content = "light dark";
    } else {
      try { localStorage.setItem("color-scheme", target); } catch (_) {}
      meta.content = target;
    }
    syncLabel();
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncLabel);
  window.addEventListener("storage", function (e) {
    if (e.key === "color-scheme") {
      meta.content = e.newValue ?? "light dark";
      syncLabel();
    }
  });

  syncLabel();
})();
