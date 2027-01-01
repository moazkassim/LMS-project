// Owner: moazkassim | Issue: Profile and Access Denied

import { AuthService } from "../services/AuthService.js";
import { Guard } from "../core/Guard.js";
import { initLayout } from "../core/layout.js";
import { clearFormErrors, formatRoleLabel, hideAlert, setFieldError, showAlert } from "../core/ui.js";

const currentUser = Guard.requireAuth();

if (currentUser) {
  initLayout({ role: currentUser.role, title: "Profile" });

  const pageTitle = document.getElementById("profile-page-title");
  const pageSubtitle = document.getElementById("profile-page-subtitle");
  const displayName = document.getElementById("profile-display-name");
  const displayRole = document.getElementById("profile-display-role");
  const alertBox = document.getElementById("profile-alert");
  const form = document.getElementById("profile-form");

  const fullNameInput = document.getElementById("profile-full-name");
  const phoneInput = document.getElementById("profile-phone");
  const emailInput = document.getElementById("profile-email");
  const roleInput = document.getElementById("profile-role");
  const imageUrlInput = document.getElementById("profile-image-url");
  const contactInput = document.getElementById("profile-contact");

  const viewActions = document.getElementById("view-actions");
  const editActions = document.getElementById("edit-actions");
  const editBtn = document.getElementById("edit-profile-btn");
  const cancelBtn = document.getElementById("cancel-edit-btn");
  const signoutBtn = document.getElementById("profile-signout-btn");

  const editableInputs = [fullNameInput, phoneInput, imageUrlInput, contactInput];
  let activeUser = currentUser;

  // Fills the profile header and form inputs with the user's current details.
  function renderUser(user) {
    const roleLabel = formatRoleLabel(user.role);
    displayName.textContent = user.fullName;
    displayRole.textContent = roleLabel;
    fullNameInput.value = user.fullName || "";
    phoneInput.value = user.phone || "";
    emailInput.value = user.email || "";
    roleInput.value = roleLabel;
    imageUrlInput.value = user.imageUrl || "";
    contactInput.value = user.contact || "";
  }

  // Switches the profile page between read-only view mode and edit mode.
  function setEditMode(editing) {
    clearFormErrors(form);
    for (const input of editableInputs) {
      input.readOnly = !editing;
    }
    viewActions.hidden = editing;
    editActions.hidden = !editing;

    pageTitle.textContent = editing ? "Edit profile" : "Profile";
    pageSubtitle.textContent = editing
      ? "Update your contact details and profile image."
      : "Review account details and contact information.";
    document.title = editing ? "Edit profile | Bright Campus" : "Profile | Bright Campus";

    const topbarTitle = document.querySelector(".topbar strong");
    if (topbarTitle) {
      topbarTitle.textContent = editing ? "Edit profile" : "Profile";
    }

    if (editing) {
      hideAlert(alertBox);
      fullNameInput.focus();
    }
  }

  renderUser(activeUser);
  setEditMode(false);

  editBtn.addEventListener("click", () => setEditMode(true));

  cancelBtn.addEventListener("click", () => {
    renderUser(activeUser);
    setEditMode(false);
  });

  signoutBtn.addEventListener("click", () => {
    AuthService.logout();
    window.location.href = `${Guard.getRootPrefix()}index.html`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFormErrors(form);
    hideAlert(alertBox);

    const result = AuthService.updateCurrentProfile({
      fullName: fullNameInput.value,
      phone: phoneInput.value,
      imageUrl: imageUrlInput.value,
      contact: contactInput.value,
    });

    if (!result.ok) {
      if (result.errors.fullName) setFieldError(fullNameInput, result.errors.fullName);
      if (result.errors.phone) setFieldError(phoneInput, result.errors.phone);
      if (result.errors.imageUrl) setFieldError(imageUrlInput, result.errors.imageUrl);
      showAlert(alertBox, {
        title: "Could not save profile",
        message: result.error,
        type: "error",
        icon: "flag",
      });
      return;
    }

    activeUser = result.user;
    renderUser(activeUser);
    setEditMode(false);
    showAlert(alertBox, {
      title: "Profile saved",
      message: "Your contact details and profile image have been updated.",
      type: "success",
      icon: "check",
    });
  });
}
