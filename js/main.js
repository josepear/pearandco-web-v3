/* ==========================================================================
   PEAR&CO — Dirección C · main.js
   ========================================================================== */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     1. Header
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const progressBar = document.querySelector(".scroll-progress");

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);

    if (progressBar) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     2. Menú móvil
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     3. Reveal al scroll (Intersection Observer + stagger)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      if (!child.hasAttribute("data-reveal")) return;
      if (child.style.getPropertyValue("--reveal-delay")) return;
      child.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, 5) * 0.06}s`
      );
    });
  });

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

  /* ------------------------------------------------------------------------
     4. Parallax suave al scroll
     ------------------------------------------------------------------------ */
  const parallaxElements = Array.from(
    document.querySelectorAll(
      "[data-parallax-x], [data-parallax-y], [data-parallax-rotate]"
    )
  );
  let parallaxItems = [];
  let parallaxTicking = false;

  function updateParallax() {
    if (!parallaxItems.length) return;

    if (reduceMotion.matches) {
      parallaxItems.forEach(({ el }) => {
        el.style.translate = "";
        el.style.rotate = "";
      });
      return;
    }

    const vh = window.innerHeight;
    const scale = window.innerWidth < 700 ? 0.45 : 1;
    const viewportCenter = window.scrollY + vh / 2;

    parallaxItems.forEach((item) => {
      const elCenter = item.baseTop + item.height / 2;
      const progress = Math.max(
        -1,
        Math.min(1, (viewportCenter - elCenter) / (vh * 0.75))
      );
      const x = progress * item.px * scale;
      const y = progress * item.py * scale;
      item.el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      if (item.rot) {
        item.el.style.rotate = `${(progress * item.rot * scale).toFixed(2)}deg`;
      }
    });
  }

  function measureParallax() {
    parallaxItems = parallaxElements.map((el) => {
      const prevTranslate = el.style.translate;
      const prevRotate = el.style.rotate;
      el.style.translate = "0px 0px";
      el.style.rotate = "0deg";
      const rect = el.getBoundingClientRect();
      const item = {
        el,
        px: parseFloat(el.dataset.parallaxX || "0") || 0,
        py: parseFloat(el.dataset.parallaxY || "0") || 0,
        rot: parseFloat(el.dataset.parallaxRotate || "0") || 0,
        baseTop: rect.top + window.scrollY,
        height: rect.height,
      };
      el.style.translate = prevTranslate;
      el.style.rotate = prevRotate;
      return item;
    });
    updateParallax();
  }

  function scheduleParallax() {
    if (parallaxTicking) return;
    parallaxTicking = true;
    window.requestAnimationFrame(() => {
      parallaxTicking = false;
      updateParallax();
    });
  }

  if (parallaxElements.length) {
    measureParallax();
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", () => {
      measureParallax();
      scheduleParallax();
    });
    window.addEventListener("load", measureParallax);

    if (typeof reduceMotion.addEventListener === "function") {
      reduceMotion.addEventListener("change", () => {
        if (reduceMotion.matches) updateParallax();
        else measureParallax();
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Formulario (Formspree + modo demostración con mailto)
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form && status) {
    const submitButton = form.querySelector('button[type="submit"]');
    const submitLabel = submitButton ? submitButton.querySelector("span") : null;
    const endpoint = form.getAttribute("action") || "";
    const isConfigured = endpoint && !/TU_ID|REPLACE|EXAMPLE/i.test(endpoint);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      status.classList.remove("is-error");
      status.textContent = "";

      const honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value) {
        form.reset();
        status.textContent = "Gracias. Hemos recibido tu mensaje.";
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (!isConfigured) {
        const name = form.querySelector("#name")?.value.trim() || "";
        const email = form.querySelector("#email")?.value.trim() || "";
        const message = form.querySelector("#message")?.value.trim() || "";
        const subject = encodeURIComponent(
          `Contacto web${name ? ` — ${name}` : ""}`
        );
        const body = encodeURIComponent(
          `Nombre: ${name}\nEmail: ${email}\n\n${message}`
        );

        const mailLink = document.createElement("a");
        mailLink.href = `mailto:info@pearandco.es?subject=${subject}&body=${body}`;
        mailLink.textContent = "Escríbenos por email";

        status.textContent = "El formulario está en modo demostración. ";
        status.append(mailLink, " y te responderemos en breve.");
        return;
      }

      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = "Enviando…";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        form.reset();
        status.textContent =
          "Gracias. Hemos recibido tu mensaje y te responderemos en breve.";
      } catch (error) {
        status.classList.add("is-error");
        status.textContent =
          "No hemos podido enviar el mensaje. Escríbenos a info@pearandco.es o inténtalo de nuevo.";
      } finally {
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = "Enviar mensaje";
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Lottie (fallback si el custom element no está disponible)
     ------------------------------------------------------------------------ */
  window.addEventListener("load", () => {
    const player = document.querySelector("lottie-player");
    if (!player) return;

    if (!customElements.get("lottie-player")) {
      const wrapper = player.closest(".hero__lottie");
      if (wrapper) wrapper.remove();
      else player.remove();
    }
  });
})();
