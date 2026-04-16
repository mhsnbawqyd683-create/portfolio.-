const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("keyup", function () {
  const value = searchInput.value.toLowerCase();

  cards.forEach(card => {
    const name = card.getAttribute("data-name").toLowerCase();
    const code = card.getAttribute("data-code");

    if (name.includes(value) || code.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
})

function openImage(src) {
    document.getElementById("imageBox").style.display = "flex";
    document.getElementById("bigImage").src = src;
}
function closeImage() {
    document.getElementById("imageBox").style.display = "none";
}
function openImage(src) {
    document.getElementById("imageBox").style.display = "flex";
}