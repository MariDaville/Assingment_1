

paragraphs = document.querySelectorAll("p");

paragraphs.forEach(function (para) {
  para.addEventListener("mouseover", function () {
    para.style.color = "blue";
    para.style.fontWeight = "bold";
  });

  para.addEventListener("mouseout", function () {
    para.style.color = "black";
    para.style.fontWeight = "normal";

  });
});



// document.getElementById("hoverEffect").addEventListener("mouseover", mouseOver);
// document.getElementById("hoverEffect").addEventListener("mouseout", mouseOut);

// function mouseOver() {
//   document.getElementById("hoverEffect").style.color = "red"; 
// };

// function mouseOut() {
//   document.getElementById("hoverEffect").style.color = "black"; 
// };




