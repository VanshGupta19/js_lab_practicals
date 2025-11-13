
function reverseString() {
  const str = document.getElementById("reverseInput").value.trim();

  if (!str) {
    alert("Please enter a string to reverse.");
    return;
  }

  const reversed = str.split("").reverse().join("");
  document.getElementById("reverseResult").innerHTML =
    `<strong>Reversed String:</strong> ${reversed}`;
}

function countVowels() {
  const paragraph = document.getElementById("paragraphInput").value.trim();

  if (!paragraph) {
    alert("Please enter a paragraph.");
    return;
  }

  const vowels = paragraph.match(/[aeiouAEIOU]/g);
  const count = vowels ? vowels.length : 0;

  document.getElementById("vowelResult").innerHTML =
    `<strong>Total Vowels:</strong> ${count}`;
}
