/* =========================================
   ELVORA — INTERACTIVE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     MOBILE NAVIGATION
  ========================================= */

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  const closeMenu = () => {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  };

  menuToggle?.addEventListener("click", () => {
    if (!nav) return;

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu when clicking outside it.
  document.addEventListener("click", (event) => {
    if (!nav || !menuToggle || !nav.classList.contains("open")) return;

    const clickedInsideNav = nav.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle) {
      closeMenu();
    }
  });

  // Close the menu with Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });


  /* =========================================
     SCROLL REVEAL ANIMATIONS
  ========================================= */

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealItems.forEach((item, index) => {
      // Stagger nearby elements slightly.
      item.style.setProperty(
        "--reveal-delay",
        `${Math.min(index % 4, 3) * 90}ms`
      );

      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => {
      item.classList.add("is-visible");
    });
  }


  /* =========================================
     PROJECT CAROUSEL CONTROLS
  ========================================= */

  const projectGrid = document.querySelector(".project-grid");
  const previousButton = document.querySelector(".carousel-prev");
  const nextButton = document.querySelector(".carousel-next");

  const scrollProjects = (direction) => {
    if (!projectGrid) return;

    const firstCard = projectGrid.querySelector(".project-card");
    if (!firstCard) return;

    const gridStyles = window.getComputedStyle(projectGrid);
    const gap = parseFloat(gridStyles.columnGap || gridStyles.gap) || 0;
    const scrollAmount = firstCard.getBoundingClientRect().width + gap;

    projectGrid.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth"
    });
  };

  previousButton?.addEventListener("click", () => {
    scrollProjects(-1);
  });

  nextButton?.addEventListener("click", () => {
    scrollProjects(1);
  });


  /* =========================================
     PROJECT CARD INTERACTION
  ========================================= */

  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach((card) => {
    const projectLink = card.querySelector(".project-visual");

    if (!projectLink) return;

    card.addEventListener("click", (event) => {
      // Allow existing links and other controls to work normally.
      if (event.target.closest("a, button")) return;

      projectLink.click();
    });
  });


  /* =========================================
     TESTIMONIAL BUTTON FEEDBACK
  ========================================= */

  const testimonialTrack = document.querySelector(".testimonial-track");
  const testimonialPrev = document.querySelector(".testimonial-carousel .quote-prev");
  const testimonialNext = document.querySelector(".testimonial-carousel .quote-next");

  const scrollTestimonials = (direction) => {
    if (!testimonialTrack) return;
    const card = testimonialTrack.querySelector(".testimonial-card");
    const gap = parseFloat(getComputedStyle(testimonialTrack).columnGap) || 0;
    const amount = card ? card.getBoundingClientRect().width + gap : testimonialTrack.clientWidth;
    testimonialTrack.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  testimonialPrev?.addEventListener("click", () => scrollTestimonials(-1));
  testimonialNext?.addEventListener("click", () => scrollTestimonials(1));


  /* =========================================
     BUTTON CLICK FEEDBACK
  ========================================= */

  document.querySelectorAll(".button, .header-cta").forEach((button) => {
    button.addEventListener("pointerdown", () => {
      button.classList.add("is-pressed");
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach((eventName) => {
      button.addEventListener(eventName, () => {
        button.classList.remove("is-pressed");
      });
    });
  });


  /* =========================================
     CURRENT YEAR
  ========================================= */

  const yearElement = document.querySelector("[data-current-year]");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

