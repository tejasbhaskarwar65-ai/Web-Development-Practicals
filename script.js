// Practical 2: HTML5 form validation and a browser-side submit message.
const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!registrationForm.checkValidity()) {
    registrationForm.reportValidity();
    return;
  }

  const participantName = document.getElementById("name").value.trim();
  formMessage.textContent = `Thank you, ${participantName}! Your demo registration is valid.`;
});

registrationForm.addEventListener("reset", function () {
  formMessage.textContent = "";
});
