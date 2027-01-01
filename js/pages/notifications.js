// Owner: moazkassim | Issue: Notifications

import { StorageManager, STORAGE_KEYS } from "../core/StorageManager.js";
import { Guard } from "../core/Guard.js";
import { initLayout } from "../core/layout.js";
import { createIcon } from "../core/icons.js";
import { showAlert } from "../core/ui.js";

const ICON_BY_TYPE = {
  assignment: "file",
  grade: "medal",
  announcement: "bell",
  exam: "clock",
  calendar: "cal",
  enrollment: "people",
  course: "book",
  question: "chat",
};

const currentUser = Guard.requireAuth();

if (currentUser) {
  const rootPrefix = Guard.getRootPrefix();
  initLayout({ role: currentUser.role, title: "Notifications" });

  const listEl = document.getElementById("notifications-list");
  const emptyEl = document.getElementById("notifications-empty");
  const alertBox = document.getElementById("notifications-alert");
  const markAllBtn = document.getElementById("mark-all-read-btn");

  // Splits a pipe-delimited notification string ("title|meta|href") into parts.
  function parseNotificationText(rawText) {
    const parts = String(rawText || "").split("|");
    return {
      title: parts[0] || "Campus update",
      meta: parts[1] || "",
      href: parts[2] || `pages/${currentUser.role}/dashboard.html`,
    };
  }

  // Loads all notifications belonging to the currently signed-in user.
  function getUserNotifications() {
    const all = StorageManager.getAll(STORAGE_KEYS.NOTIFICATIONS);
    return all.filter((item) => item && item.userId === currentUser.id);
  }

  // Builds a single <li> element for one notification item.
  function buildNotificationItem(item) {
    const parsed = parseNotificationText(item.text);
    const iconName = ICON_BY_TYPE[item.type] || "bell";

    const link = document.createElement("a");
    link.className = "item";
    link.href = rootPrefix + parsed.href;

    const tile = document.createElement("span");
    tile.className = "tile";
    tile.append(createIcon(iconName));

    const textWrap = document.createElement("span");
    textWrap.className = "text";

    const titleEl = document.createElement("strong");
    titleEl.textContent = parsed.title;

    const metaEl = document.createElement("small");
    metaEl.textContent = parsed.meta || item.date;

    textWrap.append(titleEl, metaEl);
    link.append(tile, textWrap);

    if (!item.isRead) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "New";
      link.append(badge);
    }

    link.append(createIcon("chev", "icon chevron"));

    link.addEventListener("click", () => {
      if (!item.isRead) {
        StorageManager.updateById(STORAGE_KEYS.NOTIFICATIONS, item.id, { isRead: true });
      }
    });

    const listItem = document.createElement("li");
    listItem.append(link);
    return listItem;
  }

  // Renders the notification list and updates the "Mark all read" button state.
  function renderNotifications() {
    const items = getUserNotifications();
    listEl.replaceChildren();
    emptyEl.hidden = items.length > 0;

    const hasUnread = items.some((item) => !item.isRead);
    markAllBtn.disabled = !hasUnread;

    for (const item of items) {
      listEl.append(buildNotificationItem(item));
    }
  }

  markAllBtn.addEventListener("click", () => {
    const all = StorageManager.getAll(STORAGE_KEYS.NOTIFICATIONS);
    for (const item of all) {
      if (item && item.userId === currentUser.id) {
        item.isRead = true;
      }
    }
    StorageManager.set(STORAGE_KEYS.NOTIFICATIONS, all);
    renderNotifications();
    showAlert(alertBox, {
      title: "All caught up",
      message: "All notifications have been marked as read.",
      type: "success",
      icon: "check",
    });
  });

  renderNotifications();
}
