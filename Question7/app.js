let dropdown = document.getElementById("options");
let message = document.getElementById("message");

dropdown.addEventListener("change", function () {

  switch (dropdown.value) {
    case "a":
      message.textContent = "Honda is a leading automotive manufacturer known for its reliable, fuel-efficient vehicles and innovative engineering.";
      break;

    case "b":
      message.textContent = "Jetour is a new automotive series focusing on stylish, spacious SUVs with advanced features and multi-seat configurations..";
      break;

    case "c":
      message.textContent = "Toyota offers a wide range of vehicles including sedans, SUVs like the RAV4 and Fortuner, pickup trucks such as the Hilux, hybrids, minivans, and commercial models like the Hiace and Coaster";
      break;
    
    case "d":
      message.textContent = "Suzuki offers a range of vehicles in Jamaica, including the 2025 Suzuki Fronx priced at J$4,800,000 and the 2025 Suzuki Grand Vitara at J$5,350,000.";
      break;
    
    case "e":
      message.textContent = "Kia offers a diverse lineup of vehicles, including sedans, hatchbacks, SUVs, hybrids, electric cars, and commercial models.";
      break;
    
    default:
      message.textContent = "Please select a car brand.";
  }

});