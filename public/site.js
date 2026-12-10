"use strict";

const filters = document.querySelector("[data-blog-filters]");
if (filters) {
  const search = filters.querySelector("[data-search]");
  const topic = filters.querySelector("[data-topic]");
  const empty = document.querySelector("[data-no-results]");
  const articles = Array.from(document.querySelectorAll("[data-post]"), (element) => ({
    element,
    keywords: element.textContent.toLocaleLowerCase(),
    topics: Array.from(element.querySelectorAll(".tags li"), (tag) => tag.textContent),
  }));

  function updateResults() {
    const words = search.value.trim().toLocaleLowerCase().split(/\s+/);
    let matches = 0;
    for (const article of articles) {
      const matchesSearch = words.every((word) => article.keywords.includes(word));
      const matchesTopic = !topic.value || article.topics.includes(topic.value);
      article.element.hidden = !(matchesSearch && matchesTopic);
      if (!article.element.hidden) matches += 1;
    }
    empty.hidden = matches > 0;
  }

  search.addEventListener("input", updateResults);
  topic.addEventListener("change", updateResults);
  filters.hidden = false;
  updateResults();
  window.addEventListener("pageshow", updateResults);
}

const showcase = document.querySelector("[data-work-showcase]");
if (showcase) {
  const projects = Array.from(showcase.querySelectorAll("[data-case]"));
  const diagram = showcase.querySelector("[data-work-diagram]");
  let active;
  let frame = null;

  function activate(project) {
    if (project === active) return;
    active?.classList.remove("is-active");
    project.classList.add("is-active");
    const figure = project.querySelector("[data-case-diagram]").cloneNode(true);
    diagram.replaceChildren(figure);
    active = project;
  }

  function followScroll() {
    frame = null;
    const readingLine = Math.min(window.innerHeight * 0.34, 280);
    let nearest = projects[0];
    let nearestDistance = Infinity;

    for (const project of projects) {
      const { top, bottom } = project.getBoundingClientRect();
      const distance = Math.max(top - readingLine, readingLine - bottom, 0);
      if (distance < nearestDistance) {
        nearest = project;
        nearestDistance = distance;
      }
    }

    activate(nearest);
  }

  function scheduleScrollUpdate() {
    if (frame === null) frame = window.requestAnimationFrame(followScroll);
  }

  followScroll();
  showcase.classList.add("is-enhanced");
  scheduleScrollUpdate();
  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate);
  window.addEventListener("pageshow", scheduleScrollUpdate);
  showcase.addEventListener("toggle", scheduleScrollUpdate, true);
  showcase.addEventListener("focusin", (event) => {
    const project = event.target.closest("[data-case]");
    if (project) activate(project);
  });
}

const hero = document.querySelector("[data-hero]");
if (hero) {
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const rack = hero.querySelector("[data-hero-rack]");
  let pointerX = 0;
  let pointerY = 0;
  let heroFrame = null;
  let lastPaint = null;
  let current = [0, 0, 0];

  function paintHero(now) {
    heroFrame = null;
    if (!motion.matches) {
      rack.style.removeProperty("--rack-x");
      rack.style.removeProperty("--rack-y");
      rack.style.removeProperty("--rack-tilt");
      current = [0, 0, 0];
      lastPaint = null;
      return;
    }

    const { top, height } = hero.getBoundingClientRect();
    if (top + height <= 0) {
      lastPaint = null;
      return;
    }

    const progress = Math.max(0, -top / height);
    const targets = [pointerX * 12, pointerY * 9 + progress * 38, pointerX * 3 + progress * 4];
    const elapsed = lastPaint === null ? 16 : Math.min(now - lastPaint, 40);
    const blend = 1 - Math.exp(-elapsed / 125);
    current = current.map((value, index) => {
      const distance = targets[index] - value;
      return Math.abs(distance) < 0.035 ? targets[index] : value + distance * blend;
    });

    rack.style.setProperty("--rack-x", `${current[0]}px`);
    rack.style.setProperty("--rack-y", `${current[1]}px`);
    rack.style.setProperty("--rack-tilt", `${current[2]}deg`);
    const moving = current.some((value, index) => value !== targets[index]);
    lastPaint = moving ? now : null;
    if (moving) scheduleHero();
  }

  function scheduleHero() {
    if (heroFrame === null) heroFrame = window.requestAnimationFrame(paintHero);
  }

  hero.addEventListener("pointermove", (event) => {
    if (!motion.matches || event.pointerType !== "mouse") return;
    const { left, top, width, height } = hero.getBoundingClientRect();
    pointerX = (event.clientX - left) / width - 0.5;
    pointerY = (event.clientY - top) / height - 0.5;
    scheduleHero();
  });
  hero.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
    scheduleHero();
  });
  window.addEventListener("scroll", scheduleHero, { passive: true });
  window.addEventListener("resize", scheduleHero);
  window.addEventListener("pageshow", scheduleHero);
  motion.addEventListener("change", scheduleHero);
  scheduleHero();
}
