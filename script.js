(() => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.getElementById("site-nav");
  const header = document.querySelector(".site-header");
  if (toggle && nav && header) {
    const mobile = window.matchMedia("(max-width: 720px)");
    const setOpen = (open, restoreFocus = false) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link && mobile.matches) {
        setOpen(false);
        const target = document.getElementById(link.hash.slice(1));
        if (target) {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({preventScroll: true});
        }
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false, true);
    });
    document.addEventListener("click", (event) => {
      if (!header.contains(event.target) && toggle.getAttribute("aria-expanded") === "true") setOpen(false);
    });
    mobile.addEventListener("change", () => {
      const restore = mobile.matches && nav.contains(document.activeElement);
      setOpen(false, restore);
    });
    header.classList.add("nav-ready");
    toggle.hidden = false;
  }
  document.querySelectorAll("[data-year]").forEach(node => { node.textContent = new Date().getFullYear(); });
})();
