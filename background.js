// Block Shorts URLs (Worker)
chrome.webNavigation.onBeforeNavigate.addListener(
  (details) => {
    if (details.url.includes("youtube.com/shorts")) {
      chrome.tabs.update(details.tabId, { url: "https://www.youtube.com/" });
    }
  },
  { url: [{ hostContains: "youtube.com" }] }
);
