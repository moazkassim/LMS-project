// Owner: moazkassim | Issue: Backup and Restore

import { StorageManager, DOMAIN_KEYS } from "../core/StorageManager.js";
import { Guard } from "../core/Guard.js";
import { initLayout } from "../core/layout.js";
import { validateBackupPayload } from "../core/validators.js";
import { hideAlert, showAlert } from "../core/ui.js";

// Collects all 15 LMS collections into one JSON backup object.
function createBackupData() {
  const data = {};
  for (const key of DOMAIN_KEYS) {
    data[key] = StorageManager.getAll(key);
  }
  return {
    schema: "bright-campus-lms",
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

// Saves each valid collection from a backup object into LocalStorage.
function restoreBackupData(payload) {
  const check = validateBackupPayload(payload);
  if (!check.valid) {
    return { ok: false, error: check.error };
  }

  const source = payload.data && typeof payload.data === "object" ? payload.data : payload;
  for (const key of check.collections) {
    StorageManager.set(key, source[key]);
  }
  return { ok: true, restoredCount: check.collections.length };
}

const currentUser = Guard.requireRole("admin");

if (currentUser) {
  initLayout({ role: "admin", title: "Backup & restore" });

  const mainView = document.getElementById("backup-main-view");
  const confirmView = document.getElementById("backup-confirm-view");
  const alertBox = document.getElementById("backup-alert");
  const exportBtn = document.getElementById("export-backup-btn");
  const chooseBtn = document.getElementById("choose-backup-btn");
  const fileInput = document.getElementById("backup-file-input");
  const selectedNameEl = document.getElementById("selected-backup-name");
  const cancelRestoreBtn = document.getElementById("cancel-restore-btn");
  const confirmRestoreBtn = document.getElementById("confirm-restore-btn");

  let pendingPayload = null;
  let pendingFileName = "";

  // Updates the heading text shown in the topbar.
  function setTopbarTitle(text) {
    const titleEl = document.querySelector(".topbar strong");
    if (titleEl) titleEl.textContent = text;
  }

  // Switches back to the main export/import backup screen.
  function showMainView() {
    confirmView.hidden = true;
    mainView.hidden = false;
    setTopbarTitle("Backup & restore");
    document.title = "Backup & restore | Bright Campus";
  }

  // Shows the confirmation screen before restoring an uploaded backup file.
  function showConfirmView(fileName) {
    selectedNameEl.textContent = `Selected: ${fileName}`;
    mainView.hidden = true;
    confirmView.hidden = false;
    setTopbarTitle("Restore local backup");
    document.title = "Restore local backup | Bright Campus";
  }

  exportBtn.addEventListener("click", () => {
    hideAlert(alertBox);
    const snapshot = createBackupData();
    const dateStamp = new Date().toISOString().slice(0, 10);
    const fileName = `bright-campus-${dateStamp}.json`;

    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);

    showAlert(alertBox, {
      title: "Backup exported",
      message: `Saved ${fileName} to your device.`,
      type: "success",
      icon: "check",
    });
  });

  chooseBtn.addEventListener("click", () => {
    hideAlert(alertBox);
    fileInput.value = "";
    fileInput.click();
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const check = validateBackupPayload(parsed);
        if (!check.valid) {
          showAlert(alertBox, {
            title: "Invalid backup file",
            message: check.error,
            type: "error",
            icon: "flag",
          });
          return;
        }
        pendingPayload = parsed;
        pendingFileName = file.name;
        showConfirmView(file.name);
      } catch {
        showAlert(alertBox, {
          title: "Invalid JSON file",
          message: "Could not parse the selected file. Choose a valid Bright Campus JSON backup.",
          type: "error",
          icon: "flag",
        });
      }
    };
    reader.readAsText(file);
  });

  cancelRestoreBtn.addEventListener("click", () => {
    pendingPayload = null;
    pendingFileName = "";
    showMainView();
  });

  confirmRestoreBtn.addEventListener("click", () => {
    if (!pendingPayload) {
      showMainView();
      return;
    }

    const result = restoreBackupData(pendingPayload);
    const fileLabel = pendingFileName;
    pendingPayload = null;
    pendingFileName = "";
    showMainView();

    if (!result.ok) {
      showAlert(alertBox, {
        title: "Restore failed",
        message: result.error,
        type: "error",
        icon: "flag",
      });
      return;
    }

    showAlert(alertBox, {
      title: "Backup restored",
      message: `Restored ${result.restoredCount} campus collections from ${fileLabel}.`,
      type: "success",
      icon: "check",
    });
  });
}
