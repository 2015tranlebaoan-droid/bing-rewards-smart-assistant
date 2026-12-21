const $ = id => document.getElementById(id);

function render(state) {
  $("assistToggle").checked = state.enabled;
  $("statusPill").textContent = state.enabled ? "ĐANG BẬT" : "ĐANG TẮT";
  $("statusPill").classList.toggle("on", state.enabled);
  $("taskCount").textContent = state.topics.length;
  $("doneCount").textContent = state.topics.filter(x => x.done).length;
  const list = $("topicList"); list.replaceChildren();
  if (!state.topics.length) {
    const empty = document.createElement("li"); empty.className = "empty"; empty.textContent = "Chưa có chủ đề nào."; list.append(empty);
  }
  for (const topic of state.topics) {
    const li = document.createElement("li"); li.className = "topic-item" + (topic.done ? " done" : "");
    const check = document.createElement("input"); check.type = "checkbox"; check.checked = topic.done;
    check.addEventListener("change", async () => render(await BRSAStorage.toggleTopic(topic.id)));
    const label = document.createElement("span"); label.textContent = topic.title;
    const open = document.createElement("button"); open.textContent = "Tìm";
    open.addEventListener("click", () => chrome.tabs.create({ url: "https://www.bing.com/search?q=" + encodeURIComponent(topic.title) }));
    const remove = document.createElement("button"); remove.textContent = "Xóa";
    remove.addEventListener("click", async () => render(await BRSAStorage.removeTopic(topic.id)));
    li.append(check, label, open, remove); list.append(li);
  }
  const log = $("activityList"); log.replaceChildren();
  if (!state.activity.length) { const empty = document.createElement("li"); empty.textContent = "Chưa có hoạt động."; log.append(empty); }
  for (const entry of state.activity) {
    const li = document.createElement("li");
    const date = new Date(entry.at);
    li.textContent = date.toLocaleString("vi-VN") + " · " + entry.message;
    log.append(li);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  render(await BRSAStorage.getState());
  $("assistToggle").addEventListener("change", async event => render(await BRSAStorage.setEnabled(event.target.checked)));
  $("topicForm").addEventListener("submit", async event => {
    event.preventDefault();
    render(await BRSAStorage.addTopic($("topicInput").value));
    $("topicInput").value = "";
  });
  $("openBing").addEventListener("click", () => chrome.tabs.create({ url: "https://www.bing.com/" }));
  $("clearDone").addEventListener("click", async () => {
    const state = await BRSAStorage.getState();
    state.topics = state.topics.filter(topic => !topic.done);
    await BRSAStorage.saveState(state);
    await BRSAStorage.addActivity("Đã xóa các chủ đề hoàn thành.");
    render(await BRSAStorage.getState());
  });
});