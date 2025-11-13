// Highlight input when focused
function highlight(element) {
  element.style.borderColor = "#0d47a1";
  element.style.backgroundColor = "#f0f7ff";
}

// Remove highlight when blurred
function removeHighlight(element) {
  element.style.borderColor = "#ccc";
  element.style.backgroundColor = "#fff";
}

// Validate form fields
function validateForm(event) {
  event.preventDefault();

  const firstname = document.getElementById("firstname").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const repassword = document.getElementById("repassword").value.trim();
  const terms = document.getElementById("terms").checked;
  const message = document.getElementById("message");

  if (!firstname || !username || !password || !repassword) {
    message.style.color = "red";
    message.textContent = "Please fill in all mandatory (*) fields.";
    return false;
  }

  if (password !== repassword) {
    message.style.color = "red";
    message.textContent = "Passwords do not match.";
    return false;
  }

  if (!terms) {
    message.style.color = "red";
    message.textContent = "Please agree to the terms & conditions.";
    return false;
  }

  message.style.color = "green";
  message.textContent = "Form submitted successfully!";
  document.getElementById("userForm").reset();
  return true;
}
