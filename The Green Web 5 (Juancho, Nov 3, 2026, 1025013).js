/*Juancho Nov 3 2026, 1025013*/
var form = document.getElementById("order-form");

function setError(fieldId, message) {
  var field = document.getElementById(fieldId);
  document.getElementById(fieldId + "-error").textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

function validateOrder(event) {
  event.preventDefault();
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var product = document.getElementById("product").value;
  var quantity = document.getElementById("quantity").value.trim();
  var box = document.getElementById("form-message");
  var valid = true;

  if (name === "") {
    valid = setError("name", "Please enter your full name.") && valid;
  } else if (name.length < 2) {
    valid = setError("name", "Your name must have at least 2 letters.") && valid;
  } else {
    setError("name", "");
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    valid = setError("email", "Please enter your email address.") && valid;
  } else if (!emailPattern.test(email)) {
    valid = setError("email", "This email looks wrong. Use a format like name@example.com.") && valid;
  } else {
    setError("email", "");
  }

  if (product === "") {
    valid = setError("product", "Please choose a product from the list.") && valid;
  } else {
    setError("product", "");
  }

  var number = Number(quantity);
  if (quantity === "") {
    valid = setError("quantity", "Please enter a quantity.") && valid;
  } else if (!Number.isInteger(number) || number < 1 || number > 50) {
    valid = setError("quantity", "Quantity must be a whole number from 1 to 50.") && valid;
  } else {
    setError("quantity", "");
  }

  if (valid) {
    box.className = "success";
    box.textContent = "Thank you, " + name + ". But unfortunantly we are only testing you because none of these are real.";
    form.reset();
  } else {
    box.className = "fail";
    box.textContent = "Your order was not sent. Please fix the messages shown above.";
  }
  box.focus();
}

form.addEventListener("submit", validateOrder);
