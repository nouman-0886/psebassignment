
document.addEventListener("DOMContentLoaded", () => {
  // =========================
  // MOBILE NAVIGATION
  // =========================

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav a");

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // =========================
  // SCROLL REVEAL ANIMATION
  // =========================

  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((element) => observer.observe(element));

  // =========================
  // REVIEWS SLIDER
  // =========================

  const slider = document.querySelector(".review-slider");
  const track = document.querySelector(".review-track");
  const cards = Array.from(document.querySelectorAll(".review-card"));
  const prevButton = document.querySelector(".prev-btn");
  const nextButton = document.querySelector(".next-btn");
  const dotsContainer = document.querySelector(".slider-dots");
  const counter = document.querySelector(".slider-counter");

  let currentPage = 0;
  let cardsPerPage = 3;
  let totalPages = 0;
  let autoSlide;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function getCardsPerPage() {
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 1000) return 2;
    return 3;
  }

  function updateSlider() {
    cardsPerPage = getCardsPerPage();
    totalPages = Math.ceil(cards.length / cardsPerPage);

    currentPage = Math.min(currentPage, totalPages - 1);

    const card = cards[0];

    if (!card) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const cardWidth = card.getBoundingClientRect().width;
    const distance = currentPage * cardsPerPage * (cardWidth + gap);

    track.style.transform = `translateX(-${distance}px)`;

    // Update active dot
    const dots = dotsContainer.querySelectorAll(".slider-dot");

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentPage);
      dot.setAttribute(
        "aria-current",
        index === currentPage ? "true" : "false"
      );
    });

    // Update counter
    counter.textContent =
      `${String(currentPage + 1).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}`;
  }

  function createDots() {
    dotsContainer.innerHTML = "";
    totalPages = Math.ceil(cards.length / getCardsPerPage());

    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement("button");

      dot.className = "slider-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to review slide ${i + 1}`);

      dot.addEventListener("click", () => {
        currentPage = i;
        updateSlider();
        restartAutoSlide();
      });

      dotsContainer.appendChild(dot);
    }
  }

  function nextSlide() {
    currentPage = (currentPage + 1) % totalPages;
    updateSlider();
  }

  function previousSlide() {
    currentPage = (currentPage - 1 + totalPages) % totalPages;
    updateSlider();
  }

  function stopAutoSlide() {
    clearInterval(autoSlide);
  }

  function startAutoSlide() {
    stopAutoSlide();

    if (reducedMotion || totalPages <= 1) return;

    autoSlide = setInterval(nextSlide, 4500);
  }

  function restartAutoSlide() {
    startAutoSlide();
  }

  prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoSlide();
  });

  nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoSlide();
  });

  // Pause automatic movement while user is interacting
  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);
  slider.addEventListener("focusin", stopAutoSlide);
  slider.addEventListener("focusout", startAutoSlide);

  // Touch swipe support
  let touchStartX = 0;

  slider.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].screenX;
    },
    { passive: true }
  );

  slider.addEventListener(
    "touchend",
    (event) => {
      const touchEndX = event.changedTouches[0].screenX;
      const difference = touchStartX - touchEndX;

      if (Math.abs(difference) > 45) {
        if (difference > 0) {
          nextSlide();
        } else {
          previousSlide();
        }

        restartAutoSlide();
      }
    },
    { passive: true }
  );

  // Initial setup
  createDots();
  updateSlider();
  startAutoSlide();

  // Recalculate slider when screen size changes
  let resizeTimer;

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
      createDots();
      updateSlider();
      startAutoSlide();
    }, 150);
  });

  // =========================
  // CONTACT FORM DEMO
  // =========================

  const contactForm = document.querySelector(".contact-form");
  const formStatus = document.querySelector(".form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formStatus.textContent =
      "Thank you! Your message is ready. Connect a backend or form service to receive submissions.";

    contactForm.reset();
  });
});
