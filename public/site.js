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
