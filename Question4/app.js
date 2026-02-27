

paragraph = document.createElement("p");

name = "Charles";
course = "JavaScript";

paragraph.textContent = `${name} is currently learning ${course} using template literals.`;

document.body.appendChild(paragraph);