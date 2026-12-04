/* ==========================================================================
   PEAR&CO — Dirección C · main.js
   ========================================================================== */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Header */
  const header = document.querySelector(".site-header");

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menú móvil */
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];

  function setMenu(open, restoreFocus) {
    if (!nav || !menuToggle) return;

    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("nav-open", open);

    if (open) {
      window.setTimeout(() => {
        if (navLinks[0] && nav.classList.contains("is-open")) navLinks[0].focus();
      }, 250);
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.contains("is-open");
      setMenu(!isOpen, isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenu(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900 && nav.classList.contains("is-open")) {
        setMenu(false, false);
      }
    });
  }

  /* Reveal al scroll */
  const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));

  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    revealElements.forEach((element) => element.classList.add("is-revealed"));
  } else {
    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          instance.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    revealElements.forEach((element) => observer.observe(element));
  }
})();
