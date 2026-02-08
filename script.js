function filterCards() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const name = card.getAttribute("data-name").toLowerCase();
    if (name.includes(search)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}