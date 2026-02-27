
var button = document.querySelector("#button1");

button.addEventListener("click", () => {
  var elements = document.querySelectorAll("textarea, p");

  elements.forEach(function (el) {
    el.style.borderColor ="red";
  });
});