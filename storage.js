const DEFAULT_STATE = { enabled: false, topics: [], activity: [] };

async function getState() {
  const stored = await chrome.storage.local.get("brsaState");
  return { ...DEFAULT_STATE, ...(stored.brsaState || {}) };
}

async function saveState(state) {
  await chrome.storage.local.set({ brsaState: state });
}

async function addActivity(message) {
  const state = await getState();
  state.activity.unshift({ message, at: new Date().toISOString() });
  state.activity = state.activity.slice(0, 40);
  await saveState(state);
}

async function setEnabled(enabled) {
  const state = await getState();
  state.enabled = Boolean(enabled);
  await saveState(state);
  await addActivity(state.enabled ? "Chế độ hỗ trợ đã bật." : "Chế độ hỗ trợ đã tắt.");
  return state;
}

async function addTopic(title) {
  const state = await getState();
  const clean = String(title || "").trim().slice(0, 120);
  if (!clean) return state;
  if (!state.topics.some(item => item.title.toLowerCase() === clean.toLowerCase())) {
    state.topics.unshift({ id: crypto.randomUUID(), title: clean, done: false, createdAt: new Date().toISOString() });
    await saveState(state);
    await addActivity("Đã lưu chủ đề: " + clean);
  }
  return getState();
}

async function toggleTopic(id) {
  const state = await getState();
  state.topics = state.topics.map(item => item.id === id ? { ...item, done: !item.done } : item);
  await saveState(state);
  return state;
}

async function removeTopic(id) {
  const state = await getState();
  state.topics = state.topics.filter(item => item.id !== id);
  await saveState(state);
  await addActivity("Đã xóa một chủ đề.");
  return state;
}

window.BRSAStorage = { getState, saveState, addActivity, setEnabled, addTopic, toggleTopic, removeTopic };