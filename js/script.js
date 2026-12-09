// Open and close the navigation menu on small screens.
const menuButton = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector(".navlinks");

if (menuButton && menuLinks) {
  menuButton.hidden = false;
  menuLinks.classList.add("is-collapsed");

  menuButton.addEventListener("click", function () {
    const isClosed = menuLinks.classList.toggle("is-collapsed");
    menuButton.setAttribute("aria-expanded", String(!isClosed));
  });
}

// Validate the demo forms without sending or storing personal information.
const demoForm = document.querySelector("[data-demo]");
if (demoForm) {
  const demoButton = demoForm.querySelector("button");
  const feedback = demoForm.querySelector(".form-feedback");

  function checkForm(event) {
    event.preventDefault();
    feedback.textContent = "";
    if (!demoForm.reportValidity()) return;

    if (demoForm.dataset.demo === "join") {
      feedback.textContent = "Form completed. No registration was sent.";
    } else {
      feedback.textContent =
        "Form checked. Demo only; no account was accessed.";
      demoForm.querySelector("#password").value = "";
    }
  }

  demoButton.addEventListener("click", checkForm);
  demoForm.addEventListener("submit", checkForm);
}
