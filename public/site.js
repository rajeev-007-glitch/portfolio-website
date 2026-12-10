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

const story = document.querySelector("[data-story]");
if (story) {
  const motion = window.matchMedia("(min-width: 53.01rem) and (prefers-reduced-motion: no-preference)");
  const intro = story.querySelector("[data-story-intro]");
  const rack = story.querySelector("[data-story-object]");
  let frame = null;
  let lastPaint = null;
  let progress = 0;

  function renderStory(now) {
    frame = null;
    const { top, height } = intro.getBoundingClientRect();
    const target = Math.max(0, Math.min(1, (-top / height - 0.12) / 0.62));
    const elapsed = lastPaint === null ? 16 : Math.min(now - lastPaint, 40);
    const difference = target - progress;
    progress = Math.abs(difference) < 0.002 ? target : progress + difference * (1 - Math.exp(-elapsed / 100));

    const travel = Math.min(window.innerWidth * 0.46, 552);
    rack.style.setProperty("--rack-x", `${-progress * travel}px`);
    rack.style.setProperty("--rack-y", `${-Math.sin(progress * Math.PI) * 24}px`);
    rack.style.setProperty("--rack-tilt", `${-progress * 6}deg`);
    rack.style.setProperty("--rack-scale", String(1 - progress * 0.14));

    lastPaint = progress === target ? null : now;
    if (lastPaint !== null) scheduleStory();
  }

  function scheduleStory() {
    if (motion.matches && frame === null) frame = window.requestAnimationFrame(renderStory);
  }

  function setStoryMode() {
    story.classList.toggle("is-animated", motion.matches);
    if (motion.matches) {
      scheduleStory();
      return;
    }
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    lastPaint = null;
    progress = 0;
    for (const property of ["--rack-x", "--rack-y", "--rack-tilt", "--rack-scale"]) {
      rack.style.removeProperty(property);
    }
  }

  window.addEventListener("scroll", scheduleStory, { passive: true });
  window.addEventListener("resize", scheduleStory);
  window.addEventListener("pageshow", scheduleStory);
  motion.addEventListener("change", setStoryMode);
  setStoryMode();
}
