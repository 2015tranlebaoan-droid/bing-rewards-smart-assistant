// Background worker intentionally does not perform automated searches.
chrome.runtime.onInstalled.addListener(async () => {
  const stored = await chrome.storage.local.get("brsaState");
  if (!stored.brsaState) {
    await chrome.storage.local.set({ brsaState: { enabled: false, topics: [], activity: [] } });
  }
});

// Keep the toolbar title descriptive without reading Rewards pages or account data.
chrome.runtime.onStartup?.addListener?.(() => {
  chrome.action.setTitle({ title: "Bing Rewards Smart Assistant — user-controlled mode" });
});