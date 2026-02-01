const button1 = document.querySelector(".first");
const buttonMenu = document.querySelector(".burger-menu");

buttonMenu.addEventListener("click", function () {
  document.getElementById("image-1").classList.toggle("image-1");
  document.getElementById("divka").classList.toggle("divka-menu");
});

button1.addEventListener("click", function () {
  document.getElementById("nav-1").classList.toggle("workplace");
});
