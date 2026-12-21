const $ = id => document.getElementById(id);
let currentState;

function render(state) {
  currentState = state;
  $("assistToggle").checked = state.enabled;
  $("statusPill").textContent = state.enabled ? "ĐANG BẬT" : "ĐANG TẮT";
  $("statusPill").classList.toggle("on", state.enabled);
  $("taskCount").textContent = state.topics.length;
  $("doneCount").textContent = state.topics.filter(x => x.done).length;
  const list = $("topicList");
  list.replaceChildren();
  if (!state.topics.length) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Chưa có chủ đề nào.";
    list.append(empty);
  }
  for (const topic of state.topics) {
    const li = document.createElement("li");
    li.className = "topic-item" + (topic.done ? " done" : "");
    const check = document.createElement("input");
    check.type = "checkbox"; check.checked = topic.done;
    check.addEventListener("change", async () => render(await BRSAStorage.toggleTopic(topic.id)));
    const label = document.createElement("span"); label.textContent = topic.title;
    const open = document.createElement("button"); open.textContent = "Tìm";
    open.title = "Mở tìm kiếm Bing do bạn chủ động";
    open.addEventListener("click", () => chrome.tabs.create({ url: "https://www.bing.com/search?q=" + encodeURIComponent(topic.title) }));
    const remove = document.createElement("button"); remove.textContent = "×"; remove.title = "Xóa chủ đề";
    remove.addEventListener("click", async () => render(await BRSAStorage.removeTopic(topic.id)));
    li.append(check, label, open, remove); list.append(li);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  render(await BRSAStorage.getState());
  $("assistToggle").addEventListener("change", async event => render(await BRSAStorage.setEnabled(event.target.checked)));
  $("topicForm").addEventListener("submit", async event => {
    event.preventDefault();
    const value = $("topicInput").value;
    render(await BRSAStorage.addTopic(value));
    $("topicInput").value = "";
  });
  $("openBing").addEventListener("click", () => chrome.tabs.create({ url: "https://www.bing.com/" }));
  $("dashboardBtn").addEventListener("click", () => chrome.tabs.create({ url: chrome.runtime.getURL("dashboard.html") }));
});