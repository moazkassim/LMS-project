// Owner: moazkassim | Issue: #5
// Shared DOM and form feedback helpers (uses textContent so user text stays safe).

import { createIcon } from "./icons.js";

const ROLE_LABELS = {
  admin: "Admin",
  instructor: "Instructor",
  ta: "Teaching assistant",
  student: "Student",
};

// Converts a role key like "ta" into a display label like "Teaching assistant".
export function formatRoleLabel(role) {
  const key = String(role || "").toLowerCase();
  return ROLE_LABELS[key] || "Student";
}

// Creates a DOM element with optional attributes and child nodes.
export function createEl(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;

    if (key === "className") {
      node.className = value;
    } else if (key === "textContent") {
      node.textContent = value;
    } else if (value === true) {
      node.setAttribute(key, "");
    } else {
      node.setAttribute(key, String(value));
    }
  }

  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child);
  }

  return node;
}

// Displays a styled status/error/success alert message inside a container element.
export function showAlert(container, options = {}) {
  if (!container) return;

  const title = options.title || "";
  const message = options.message || "";
  const type = options.type || "info";
  const typeClass = type !== "info" ? ` ${type}` : "";

  container.className = `alert${typeClass}`;
  container.replaceChildren();

  let iconName = options.icon;
  if (!iconName) {
    if (type === "success") iconName = "check";
    else if (type === "error" || type === "warning") iconName = "flag";
    else iconName = "bell";
  }
  container.append(createIcon(iconName));

  const body = document.createElement("div");
  if (title) {
    const strong = document.createElement("strong");
    strong.textContent = title;
    body.append(strong);
  }
  if (message) {
    const text = document.createElement("p");
    text.textContent = message;
    body.append(text);
  }

  container.append(body);
  container.hidden = false;
}

// Hides and clears an alert container.
export function hideAlert(container) {
  if (!container) return;
  container.hidden = true;
  container.replaceChildren();
}

// Marks a form input as invalid and shows an error message under its .field wrapper.
export function setFieldError(inputEl, message) {
  if (!inputEl) return;

  inputEl.classList.add("invalid");
  inputEl.setAttribute("aria-invalid", "true");

  const field = inputEl.closest(".field");
  if (!field) return;

  let errorEl = field.querySelector(".field-error");
  if (!errorEl) {
    errorEl = document.createElement("small");
    errorEl.className = "field-error";
    field.append(errorEl);
  }
  errorEl.textContent = message;
}

// Removes all invalid highlights and error messages inside a form.
export function clearFormErrors(formEl) {
  if (!formEl) return;

  for (const input of formEl.querySelectorAll(".invalid")) {
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
  }
  for (const errorEl of formEl.querySelectorAll(".field-error")) {
    errorEl.remove();
  }
}
