// BlogSphere contact form demo interaction.
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (!contactForm || !formAlert) return;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    // This assessment interaction shows a confirmation; no email is transmitted.
    formAlert.classList.remove("d-none");
    contactForm.reset();
  });
});
