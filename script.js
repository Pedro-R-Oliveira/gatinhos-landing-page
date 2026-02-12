const btn = document.getElementById("btn");
const nav = document.getElementById("nav");

function side_bar() {
  nav.classList.toggle("active");
}

btn.addEventListener("click", side_bar);
