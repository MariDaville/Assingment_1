// var button = document.querySelector("#btn1");
// var element = document.querySelectorAll("div");

// button.addEventListener("click", function () {
//     element.style.background = "blue";
//     element.style.color = "white";

// });

var button = document.querySelector("#btn1");
var element = document.querySelectorAll("div");

button.addEventListener("click", () => {
  var elements = document.querySelectorAll("div.tutorial");

  elements.forEach(function (el) {
    el.style.background ="yellow";
  });
});