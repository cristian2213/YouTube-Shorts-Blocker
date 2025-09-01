function removeShorts() {
  // Hide Shorts shelf on homepage ✅
  document
    .querySelectorAll("ytd-rich-shelf-renderer[is-shorts]")
    .forEach((el) => {
      el.remove();
    });

  // Hide Shorts in sidebar ✅
  document
    .querySelectorAll('a[title="Shorts"]')
    .forEach((el) => el.parentElement.remove());

  // Hide Shorts from search results ✅
  document.querySelectorAll("grid-shelf-view-model").forEach((container) => {
    container.remove();
  });

  // If user directly visits a Shorts URL → redirect to homepage ✅
  if (location.pathname.startsWith("/shorts")) {
    window.location.replace("https://www.youtube.com/");
  }
}

// Run initially
removeShorts();

// Keep observing for dynamically loaded content✅
const observer = new MutationObserver(removeShorts);
observer.observe(document.body, { childList: true, subtree: true });
