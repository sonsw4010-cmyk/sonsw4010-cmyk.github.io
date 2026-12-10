(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const printBtn = document.getElementById("printBtn");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "라이트" : "다크";
    }
  }

  const saved = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", next);
      applyTheme(next);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      const prev = root.getAttribute("data-theme");
      root.setAttribute("data-theme", "light");
      window.print();
      if (prev) root.setAttribute("data-theme", prev);
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      cards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        const show = filter === "all" || tags.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
})();
