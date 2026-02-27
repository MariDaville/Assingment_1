function myFunction() {
  let output = "";
  
  
  let styleSheets = document.styleSheets;

  for (let i = 0; i < styleSheets.length; i++) {
    let rules = styleSheets[i].cssRules;

    for (let j = 0; j < rules.length; j++) {
      output += rules[j].cssText + "\n";
    }
  }

  document.getElementById("demo").innerText = output;
}