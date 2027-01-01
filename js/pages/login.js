// Owner: moazkassim | Issue: #7

import { AuthService } from "../services/AuthService.js";
import { Guard } from "../core/Guard.js";
import { hydrateIcons } from "../core/icons.js";
import { clearFormErrors, hideAlert, setFieldError, showAlert } from "../core/ui.js";

AuthService.ensureSeeded();
hydrateIcons(document);

const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const alertBox = document.getElementById("login-alert");
const submitBtn = document.getElementById("login-submit");

// Clears previous form errors and resets the sign-in button text.
function resetFeedback() {
  clearFormErrors(form);
  hideAlert(alertBox);
  submitBtn.textContent = "Sign in";
}

// Attempts to log in with the entered credentials and redirects on success.
function handleLoginAttempt(email, password) {
  resetFeedback();
  const result = AuthService.login(email, password);

  if (!result.ok) {
    if (result.errors.email) setFieldError(emailInput, result.errors.email);
    if (result.errors.password) setFieldError(passwordInput, result.errors.password);
    showAlert(alertBox, {
      title: result.title || "Sign-in failed",
      message: result.error,
      type: "error",
      icon: "flag",
    });
    submitBtn.textContent = "Try again";
    return;
  }

  Guard.redirectToDashboard(result.user);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleLoginAttempt(emailInput.value, passwordInput.value);
});

emailInput.addEventListener("input", resetFeedback);
passwordInput.addEventListener("input", resetFeedback);

for (const btn of document.querySelectorAll("[data-demo-role]")) {
  btn.addEventListener("click", () => {
    resetFeedback();
    const role = btn.getAttribute("data-demo-role");
    const result = AuthService.loginAsDemoRole(role);
    if (result.ok) {
      Guard.redirectToDashboard(result.user);
    } else {
      showAlert(alertBox, {
        title: "Demo sign-in unavailable",
        message: result.error,
        type: "error",
        icon: "flag",
      });
    }
  });
}

for (const btn of document.querySelectorAll("[data-demo-error]")) {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-demo-error");
    if (mode === "wrong") {
      emailInput.value = "maya.chen@brightcampus.edu";
      passwordInput.value = "wrong-password";
    } else {
      emailInput.value = "jordan.reed@brightcampus.edu";
      passwordInput.value = "password123";
    }
    handleLoginAttempt(emailInput.value, passwordInput.value);
  });
}
