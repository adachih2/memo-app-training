const form = document.querySelector("#memo-form");
const input = document.querySelector("#memo-input");
const list = document.querySelector("#memo-list");
const count = document.querySelector("#memo-count");
const STORAGE_KEY = "memo-app:memos";

function updateCount() {
  count.textContent = `${list.children.length}件`;
}

function getMemos() {
  return Array.from(list.children, (item) => item.textContent);
}

function saveMemos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(getMemos()));
}

function createMemoItem(text) {
  const item = document.createElement("li");
  item.textContent = text;

  item.addEventListener("click", () => {
    item.remove();
    saveMemos();
    updateCount();
  });

  return item;
}

function loadMemos() {
  let savedMemos = [];

  try {
    const parsedMemos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(parsedMemos)) {
      savedMemos = parsedMemos;
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  savedMemos.forEach((text) => {
    list.appendChild(createMemoItem(text));
  });

  updateCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (text === "") {
    return;
  }

  list.appendChild(createMemoItem(text));
  input.value = "";
  input.focus();
  saveMemos();
  updateCount();
});

loadMemos();
