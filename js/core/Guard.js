// Owner: moazkassim | Issue: #7
// Protects pages by checking if a user is logged in and has the right role.

import { AuthService } from "../services/AuthService.js";
import { StorageManager } from "./StorageManager.js";

// Gets the given path (or current browser URL) using forward slashes.
function getCleanPath(pathname) {
  let path = pathname;
  if (!path && typeof window !== "undefined") {
    path = window.location.pathname;
  }
  return (path || "").replaceAll("\\", "/");
}

// Returns how many "../" steps are needed to go back to the project root.
export function getRootPrefix(pathname = "") {
  const path = getCleanPath(pathname);

  const pagesIndex = path.lastIndexOf("/pages/");
  if (pagesIndex === -1) {
    return "";
  }

  const afterPages = path.slice(pagesIndex + "/pages/".length);
  const parts = afterPages.split("/").filter((part) => part !== "");
  return "../".repeat(parts.length);
}

// Detects the role name from the URL folder (admin, instructor, ta, or student).
export function detectRoleFromPath(pathname = "") {
  const path = getCleanPath(pathname);

  if (path.includes("/pages/admin/")) return "admin";
  if (path.includes("/pages/instructor/")) return "instructor";
  if (path.includes("/pages/ta/")) return "ta";
  if (path.includes("/pages/student/")) return "student";

  return null;
}

export class Guard {
  // Returns the "../" prefix to reach the project root from the current page.
  static getRootPrefix(pathname) {
    return getRootPrefix(pathname);
  }

  // Checks if someone is logged in. If not, redirects to index.html.
  static requireAuth(options = {}) {
    const shouldRedirect = options.redirect !== false;
    const user = AuthService.getCurrentUser();

    if (user) {
      return user;
    }

    if (shouldRedirect && typeof window !== "undefined") {
      const currentPage = window.location.pathname + window.location.search;
      StorageManager.setSession("redirectAfterLogin", currentPage);
      window.location.replace(getRootPrefix() + "index.html");
    }

    return null;
  }

  // Checks if the logged-in user has an allowed role (one role or an array of roles).
  static requireRole(allowedRoles, options = {}) {
    const shouldRedirect = options.redirect !== false;
    const user = Guard.requireAuth(options);

    if (!user) {
      return null;
    }

    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    if (roles.includes(user.role)) {
      return user;
    }

    if (shouldRedirect && typeof window !== "undefined") {
      StorageManager.setSession("deniedContext", {
        attemptedPath: window.location.pathname,
        requiredRoles: roles,
        userRole: user.role,
      });
      window.location.replace(getRootPrefix() + "pages/denied.html");
    }

    return null;
  }

  // Sends the logged-in user to their role's dashboard page.
  static redirectToDashboard(user) {
    if (!user || typeof window === "undefined") {
      return;
    }

    const dashboardUrl = AuthService.getDashboardPath(user.role, getRootPrefix());
    window.location.href = dashboardUrl;
  }
}

export default Guard;
