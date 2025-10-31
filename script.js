//your code here!
const list = document.getElementById("list");
let itemCount = 0;

// Function to add list items
function addItems(num) {
  for (let i = 0; i < num; i++) {
    itemCount++;
    const li = document.createElement("li");
    li.textContent = `List Item ${itemCount}`;
    list.appendChild(li);
  }
}

// Load initial 10 items
addItems(10);

// Detect scroll to bottom
window.addEventListener("scroll", () => {
  // If the user has reached the bottom
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    addItems(2); // Add 2 more
  }
});

