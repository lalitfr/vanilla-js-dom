const addBtn = document.getElementById("addEvent");
const eventList = document.getElementById("eventList");

addBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const desc = document.getElementById("desc").value;

  if (!title || !date) {
    alert("Title and Date required");
    return;
  }

  const card = document.createElement("div");
  card.className = "event-card";

  card.innerHTML = `
    <span class="delete">❌</span>
    <h3>${title}</h3>
    <p><b>Date:</b> ${date}</p>
    <p><b>Category:</b> ${category}</p>
    <p>${desc}</p>
  `;

  eventList.appendChild(card);

  document.querySelectorAll("input, textarea").forEach(el => el.value = "");
});

// EVENT DELEGATION
eventList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    e.target.closest(".event-card").remove();
  } else if (e.target.closest(".event-card")) {
    e.target.closest(".event-card").classList.toggle("highlight");
  }
});
