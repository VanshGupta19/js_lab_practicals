// Highlight and remove highlight events
function highlight(element) {
  element.style.backgroundColor = "#eef4ff";
}

function removeHighlight(element) {
  element.style.backgroundColor = "#fff";
}

// Form validation
function validateForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const sex = document.querySelector('input[name="sex"]:checked');
  const eyeColor = document.getElementById("eyeColor").value;
  const athletic = document.getElementById("athletic").value.trim();
  const message = document.getElementById("message");

  if (!name) {
    message.style.color = "red";
    message.textContent = "Please enter your name.";
    return false;
  }

  if (!sex) {
    message.style.color = "red";
    message.textContent = "Please select your sex.";
    return false;
  }

  if (!eyeColor) {
    message.style.color = "red";
    message.textContent = "Please select your eye color.";
    return false;
  }

  if (!athletic) {
    message.style.color = "red";
    message.textContent = "Please describe your athletic ability.";
    return false;
  }

  message.style.color = "green";
  message.textContent = "Form submitted successfully!";
  document.getElementById("gymForm").reset();
  return true;
}
