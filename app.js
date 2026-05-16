const form = document.querySelector("#memo-form");
const input = document.querySelector("#memo-input");
const list = document.querySelector("#memo-list");
const count = document.querySelector("#memo-count");

function updateCount() {
  count.textContent = `${list.children.length}件`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (text === "") {
    return;
  }

  const item = document.createElement("li");
  item.textContent = text;

  item.addEventListener("click", () => {
    item.remove();
    updateCount();
  });

  list.appendChild(item);
  input.value = "";
  input.focus();
  updateCount();
});