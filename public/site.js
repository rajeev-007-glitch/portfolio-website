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

const story = document.querySelector("[data-scroll-story]");
if (story) {
  const chapters = Array.from(story.querySelectorAll("[data-chapter]"));
  const scenes = Array.from(story.querySelectorAll("[data-scene]"));
  const links = Array.from(story.querySelectorAll("[data-story-index] a"));
  let active = -1;
  let frame = null;

  function showChapter(index) {
    if (active === index) return;
    if (active >= 0) {
      scenes[active].classList.remove("is-current");
      links[active].removeAttribute("aria-current");
    }
    scenes[index].classList.add("is-current");
    links[index].setAttribute("aria-current", "step");
    active = index;
  }

  function followStory() {
    frame = null;
    const readingLine = window.innerHeight * 0.52;
    let index = 0;

    for (let i = 1; i < chapters.length; i += 1) {
      if (chapters[i].getBoundingClientRect().top > readingLine) break;
      index = i;
    }

    showChapter(index);
  }

  function scheduleStory() {
    if (frame === null) frame = window.requestAnimationFrame(followStory);
  }

  story.classList.add("is-enhanced");
  followStory();
  window.addEventListener("scroll", scheduleStory, { passive: true });
  window.addEventListener("resize", scheduleStory);
  window.addEventListener("pageshow", scheduleStory);
}
