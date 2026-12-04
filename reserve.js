/* Bookworm Corner practice site | Bug Bash practice copy | Author: Juancho Mathayus T. Natividad | Reg: 1025013, Nov 30  El Etihad
   Checks three fields when the form is sent and writes a message for each problem. */
const form = document.getElementById("reserve-form");

form.addEventListener("submit", function (event) {
  const name = document.getElementById("full-name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const book = document.getElementById("book").value.trim(); /* The end of book is missing the trim. */
  let ok = true;

  /* clear old messages */
  document.getElementById("name-error").textContent = "";
  document.getElementById("phone-error").textContent = "";
  document.getElementById("book-error").textContent = "";
  document.getElementById("form-status").textContent = "";

  if (name.length > 2) {
    document.getElementById("name-error").textContent = "Please enter your name (at least 2 letters).";
    ok = false;
  }

  const phonePattern = /^05\d\s?\d{3}\s?\d{4}$/;   /* e.g. 050 123 4567 */
  if (!phonePattern.test(phone)) {
    document.getElementById("phone-error").textContent = "Please enter a UAE mobile number like 050 123 4567.";
    ok = false;
  }

  if (book === "") {
    document.getElementById("book-error").textContent = "Please choose a book.";
    ok = false;
  }

  if (ok) {
    document.getElementById("form-status").innerHTML =
      "Thank you, " + name + ". " + book + " is held for you for three days.";
    form.reset();
  }
});
