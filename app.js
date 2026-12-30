const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (header && toggle && nav) {
  const desktop = window.matchMedia("(min-width: 981px)");
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setMenuState = (open, restoreFocus = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (!open && restoreFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => setMenuState(!isOpen()));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a") && isOpen()) setMenuState(false, true);
  });
  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") {
      setMenuState(false, true);
      return;
    }
    if (event.key !== "Tab") return;
    const links = [toggle, ...nav.querySelectorAll("a[href]")];
    const first = links[0],
      last = links[links.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  desktop.addEventListener("change", (event) => {
    if (event.matches) setMenuState(false);
  });
  const updateHeader = () =>
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

const stats = [...document.querySelectorAll(".hero-stats .stat")];
if (stats.length > 1) {
  let index = 0;
  let timer = null;
  const startStats = () => {
    window.clearInterval(timer);
    if (motion.matches || document.hidden) return;
    timer = window.setInterval(() => {
      stats[index].classList.remove("is-active");
      index = (index + 1) % stats.length;
      stats[index].classList.add("is-active");
    }, 3500);
  };
  document.addEventListener("visibilitychange", startStats);
  motion.addEventListener("change", startStats);
  startStats();
}

const revealElements = document.querySelectorAll(
  "[data-reveal], [data-reveal-group]",
);
if (motion.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach((el) => el.classList.add("is-revealed"));
} else {
  const observer = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        instance.unobserve(entry.target);
      });
    },
    { threshold: 0.08 },
  );
  revealElements.forEach((el) => observer.observe(el));
  motion.addEventListener("change", (event) => {
    if (!event.matches) return;
    revealElements.forEach((el) => el.classList.add("is-revealed"));
    observer.disconnect();
  });
}
document.documentElement.classList.add("js");

/* ========================================
   OBJECTS — SCROLL-SNAP CAROUSEL
======================================== */
document.querySelectorAll("[data-object-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-object-track]");
  const controls = carousel.querySelector("[data-object-controls]");
  const prev = carousel.querySelector("[data-object-prev]");
  const next = carousel.querySelector("[data-object-next]");
  if (!track || !controls || !prev || !next) return;

  const cards = [...track.querySelectorAll(".object-card")];
  if (!cards.length) return;

  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const updateControls = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= maxScroll() - 2;
  };

  const move = (direction) => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = cards[0].getBoundingClientRect().width + gap;
    const position = Math.round(track.scrollLeft / step);
    track.scrollTo({
      left: Math.max(0, Math.min(maxScroll(), (position + direction) * step)),
      behavior: motion.matches ? "instant" : "smooth",
    });
  };

  // Auto-advance independent of pointer hover, focus and observer callbacks.
  // The interval is always armed; layout is measured on each tick.
  const desktopCarousel = window.matchMedia("(min-width: 981px)");
  let timer = null;
  let touching = false;

  const advance = () => {
    if (document.hidden || touching || maxScroll() <= 2) return;
    if (track.scrollLeft >= maxScroll() - 2) {
      track.scrollTo({ left: 0, behavior: "instant" });
    } else {
      move(1);
    }
  };

  const startAutoplay = () => {
    window.clearInterval(timer);
    timer = window.setInterval(advance, desktopCarousel.matches ? 2000 : 2000);
  };

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" || event.pointerType === "pen")
      touching = true;
  });
  const finishTouch = () => {
    if (!touching) return;
    touching = false;
    startAutoplay();
  };
  window.addEventListener("pointerup", finishTouch);
  window.addEventListener("pointercancel", finishTouch);
  window.addEventListener("blur", finishTouch);
  desktopCarousel.addEventListener("change", startAutoplay);
  document.addEventListener("visibilitychange", startAutoplay);

  prev.addEventListener("click", () => {
    move(-1);
    startAutoplay();
  });
  next.addEventListener("click", () => {
    move(1);
    startAutoplay();
  });
  track.addEventListener("scroll", updateControls, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
    startAutoplay();
  });

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(updateControls);
    resizeObserver.observe(track);
  } else {
    window.addEventListener("resize", updateControls);
  }
  controls.hidden = false;
  updateControls();
  startAutoplay();
});

/* ========================================
   PROCESS — SCROLL-TRIGGERED TIMELINE
======================================== */
document.querySelectorAll("[data-process]").forEach((section) => {
  const list = section.querySelector(".process-list");
  const items = [...section.querySelectorAll(".process-item")];
  if (
    !list ||
    !items.length ||
    motion.matches ||
    !("IntersectionObserver" in window)
  )
    return;

  // Only hide content after the animation can be initialized.
  section.classList.add("is-animated");

  const listObserver = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        section.classList.add("is-visible");
        instance.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );

  const itemObserver = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      });
    },
    { threshold: 0.2 },
  );

  listObserver.observe(list);
  items.forEach((item) => itemObserver.observe(item));

  motion.addEventListener("change", (event) => {
    if (!event.matches) return;
    section.classList.remove("is-animated");
    listObserver.disconnect();
    itemObserver.disconnect();
  });
});
