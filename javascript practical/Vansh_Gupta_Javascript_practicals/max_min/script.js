function findMinMax() {
  const input = document.getElementById("numberInput").value.trim();

  if (!input) {
    alert("Please enter numbers separated by commas.");
    return;
  }

  // Convert input string into an array of numbers
  const numbers = input
    .split(",")
    .map(num => Number(num.trim()))
    .filter(num => !isNaN(num));

  if (numbers.length === 0) {
    alert("Please enter valid numeric values only.");
    return;
  }

  // Find max and min
  const maxValue = Math.max(...numbers);
  const minValue = Math.min(...numbers);

  // Display results
  document.getElementById("arrayDisplay").textContent = numbers.join(", ");
  document.getElementById("maxDisplay").textContent = maxValue;
  document.getElementById("minDisplay").textContent = minValue;

  // Reveal result box
  document.getElementById("results").classList.remove("hidden");
}
