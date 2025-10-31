// Select the scrolling container
const list = document.getElementById("infi-list");

// Counter for items
let count = 1;

// Function to add items to the list
function addItems(num) {
  for (let i = 0; i < num; i++) {
    const item = document.createElement("div");
    item.className = "item";
    item.textContent = "Item " + count;
    list.appendChild(item);
    count++;
  }
}

// Initially load 10 items
addItems(10);

// Detect when the user scrolls to the bottom
list.addEventListener("scroll", function () {
  if (list.scrollTop + list.clientHeight >= list.scrollHeight) {
    addItems(2);
  }
});
