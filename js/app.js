(() => {
  // ----- Utilities -----
  const $ = (sel) => document.querySelector(sel);

  // ----- DOM elements -----
  const themeToggle = $("#themeToggle");
  const deployStamp = $("#deployStamp");
  const year = $("#year");
  const appVersion = $("#appVersion");

  const form = $("#contactForm");
  const status = $("#formStatus");
  const nameInput = $("#name");
  const emailInput = $("#email");
  const messageInput = $("#message");

  const errorName = $("#errorName");
  const errorEmail = $("#errorEmail");
  const errorMessage = $("#errorMessage");

  // ----- Theme handling -----
  const THEME_KEY = "demo_theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.textContent = isLight ? "Toggle theme (Light)" : "Toggle theme (Dark)";
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const preferred = saved || "dark";
    applyTheme(preferred);
  }

  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "light" ? "dark" : "light";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  // ----- Deployment stamp -----
  // Useful: update this on each Jenkins deployment (optionally)
  // If Jenkins doesn't modify files, this still updates per browser load using build time.
  function initDeployStamp() {
    const now = new Date();
    deployStamp.textContent = now.toLocaleString();
  }

  // ----- Footer -----
  function initFooter() {
    year.textContent = String(new Date().getFullYear());
    // You can update version manually or replace it via Jenkins later
    appVersion.textContent = "1.0.0";
  }

  // ----- Form validation -----
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(el, msg) {
    el.textContent = msg || "";
  }

  function validate() {
    let ok = true;

    const name = (nameInput.value || "").trim();
    const email = (emailInput.value || "").trim();
    const message = (messageInput.value || "").trim();

    if (name.length < 2) {
      setError(errorName, "Please enter at least 2 characters.");
      ok = false;
    } else {
      setError(errorName, "");
    }

    if (!emailRegex.test(email)) {
      setError(errorEmail, "Please enter a valid email address.");
      ok = false;
    } else {
      setError(errorEmail, "");
    }

    if (message.length < 10) {
      setError(errorMessage, "Message should be at least 10 characters.");
      ok = false;
    } else {
      setError(errorMessage, "");
    }

    return ok;
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";

    if (!validate()) {
      status.textContent = "❌ Please fix the errors above and try again.";
      status.classList.remove("status--ok");
      status.classList.add("status--bad");
      return;
    }

    status.textContent = "✅ Looks good! (Demo only — no backend submission.)";
    status.classList.remove("status--bad");
    status.classList.add("status--ok");
    form.reset();
  });

  // ----- Add status styling via JS (keeps CSS simpler) -----
  const style = document.createElement("style");
  style.textContent = `
    .status { margin: 0.3rem 0 0; color: var(--muted); }
    .status--ok { color: #2ee59d; }
    .status--bad { color: var(--danger); }
  `;
  document.head.appendChild(style);

  // ----- Init -----
  initTheme();
  initDeployStamp();
  initFooter();
})();