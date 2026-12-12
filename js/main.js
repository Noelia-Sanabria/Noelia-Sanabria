/* ==========================================================================
   Portfolio & CV Profesional — Noelia Elisabet Sanabria
   Interactividad en JavaScript Vanilla
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-ready");

  initTheme();
  initMobileMenu();
  initProjectFilters();
  initSubjectsAccordion();
  initCertificateModal();
  initCopyButtons();
  initPrintButton();
  initScrollReveal();
  initActiveNavLinks();

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

/* --------------------------------------------------------------------------
   1. Tema Claro / Oscuro persistido en localStorage
   -------------------------------------------------------------------------- */
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("ns-theme");

  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  toggleBtn?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("ns-theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("ns-theme", "dark");
    }
  });
}

/* --------------------------------------------------------------------------
   2. Menú móvil responsive
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   3. Filtro de proyectos por categoría
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Acordeón de materias destacadas de ISTEA
   -------------------------------------------------------------------------- */
function initSubjectsAccordion() {
  const trigger = document.getElementById("subjects-toggle");
  const panel = document.getElementById("subjects-panel");
  if (!trigger || !panel) return;

  trigger.addEventListener("click", () => {
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
  });
}

/* --------------------------------------------------------------------------
   5. Modal de vista previa de certificados (imagen o PDF)
   -------------------------------------------------------------------------- */
function initCertificateModal() {
  const modal = document.getElementById("cert-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const openTabLink = document.getElementById("modal-open-tab");
  const closeBtn = document.getElementById("modal-close");
  const previewButtons = document.querySelectorAll(".preview-cert-btn");

  if (!modal || !modalTitle || !modalBody || !openTabLink || !closeBtn) return;

  const closeModal = () => {
    modal.hidden = true;
    modalBody.innerHTML = "";
    document.body.style.overflow = "";
  };

  previewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.dataset.certTitle || "Certificado";
      const src = btn.dataset.certSrc || "";
      const type = btn.dataset.certType || "image";

      modalTitle.textContent = title;
      openTabLink.href = src;
      modalBody.innerHTML = "";

      if (type === "pdf") {
        const iframe = document.createElement("iframe");
        iframe.src = src;
        iframe.title = title;
        modalBody.appendChild(iframe);
      } else {
        const img = document.createElement("img");
        img.src = src;
        img.alt = title;
        modalBody.appendChild(img);
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   6. Copiar correo o teléfono con confirmación toast
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll(".copy-btn");

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copiado: ${value}`);
      } catch {
        showToast(`Dato: ${value}`);
      }
    });
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

/* --------------------------------------------------------------------------
   7. Imprimir / Guardar CV en PDF
   -------------------------------------------------------------------------- */
function initPrintButton() {
  const printBtn = document.getElementById("print-cv");
  printBtn?.addEventListener("click", () => {
    window.print();
  });
}

/* --------------------------------------------------------------------------
   8. Animación suave de aparición al hacer scroll
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   9. Resaltar sección activa en el menú de navegación
   -------------------------------------------------------------------------- */
function initActiveNavLinks() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}
