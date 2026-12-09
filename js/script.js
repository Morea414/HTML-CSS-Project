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

// Select the membership plan chosen on the previous page.
const planSelect = document.querySelector("#plan");
if (planSelect) {
  const selectedPlan = new URLSearchParams(window.location.search).get("plan");
  if (["basic", "pro", "elite"].includes(selectedPlan)) {
    planSelect.value = selectedPlan;
  }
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
      const plan = planSelect.options[planSelect.selectedIndex].textContent;
      feedback.textContent = "Selected plan: " + plan + ". Demo only; no registration was sent.";
    } else {
      feedback.textContent = "Form checked. Demo only; no account was accessed.";
      demoForm.querySelector("#password").value = "";
    }
  }

  demoButton.addEventListener("click", checkForm);
  demoForm.addEventListener("submit", checkForm);
}
