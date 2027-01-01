// Owner: moazkassim | Issue: #5 (Shared Layout #36)
// Builds the shared sidebar and topbar and connects the collapse toggle and sign-out links.

import { StorageManager } from "./StorageManager.js";
import { AuthService } from "../services/AuthService.js";
import { detectRoleFromPath, getRootPrefix } from "./Guard.js";
import { createIcon, hydrateIcons } from "./icons.js";
import { formatRoleLabel } from "./ui.js";

// Sidebar navigation links for each user role.
export const ROLE_NAV = {
  student: [
    { label: "Dashboard", href: "pages/student/dashboard.html", icon: "home", match: ["dashboard.html"] },
    { label: "Course catalog", href: "pages/student/catalog.html", icon: "grid", match: ["catalog.html", "course.html"] },
    { label: "My courses", href: "pages/student/my-courses.html", icon: "book", match: ["my-courses.html", "lesson.html"] },
    { label: "Assignments", href: "pages/student/assignments.html", icon: "file", match: ["assignments.html"] },
    { label: "Exams", href: "pages/student/exams.html", icon: "clock", match: ["exams.html", "/exams/"] },
    { label: "Grades", href: "pages/student/grades.html", icon: "chart", match: ["grades.html"] },
    { label: "Learning progress", href: "pages/student/progress.html", icon: "chart", match: ["progress.html"] },
    { label: "Certificates", href: "pages/student/certificates.html", icon: "medal", match: ["certificates.html"] },
  ],
  admin: [
    { label: "Dashboard", href: "pages/admin/dashboard.html", icon: "home", match: ["dashboard.html"] },
    { label: "Users", href: "pages/admin/users.html", icon: "people", match: ["users.html", "create-user.html", "edit-user.html"] },
    { label: "Categories", href: "pages/admin/categories.html", icon: "grid", match: ["categories.html", "create-category.html", "edit-category.html"] },
    { label: "Courses", href: "pages/admin/courses.html", icon: "book", match: ["courses.html", "create-course.html", "edit-course.html"] },
    { label: "Enrollments", href: "pages/admin/enrollments.html", icon: "check", match: ["enrollments.html"] },
    { label: "Reports", href: "pages/admin/reports.html", icon: "chart", match: ["reports.html", "academic-performance.html"] },
    { label: "Announcements", href: "pages/admin/announcements.html", icon: "bell", match: ["announcements.html", "create-annoucement.html", "edit-annoucement.html"] },
    { label: "Backup & restore", href: "pages/admin/backup.html", icon: "gear", match: ["backup.html"] },
  ],
  instructor: [
    { label: "Dashboard", href: "pages/instructor/dashboard.html", icon: "home", match: ["dashboard.html"] },
    { label: "Course builder", href: "pages/instructor/course-builder.html", icon: "book", match: ["course-builder.html"] },
    { label: "Assignments", href: "pages/instructor/assignments.html", icon: "file", match: ["assignments.html"] },
    { label: "Exams", href: "pages/instructor/exams.html", icon: "clock", match: ["exams.html", "/new_exam/"] },
    { label: "Exam results", href: "pages/instructor/exam-results.html", icon: "chart", match: ["exam-results.html"] },
    { label: "Grades", href: "pages/instructor/grades.html", icon: "medal", match: ["grades.html", "publish_grades.html"] },
    { label: "Student progress", href: "pages/instructor/progress.html", icon: "chart", match: ["progress.html"] },
    { label: "Questions", href: "pages/instructor/questions.html", icon: "chat", match: ["questions.html"] },
    { label: "Announcements", href: "pages/instructor/announcements.html", icon: "bell", match: ["announcements.html"] },
  ],
  ta: [
    { label: "Dashboard", href: "pages/ta/dashboard.html", icon: "home", match: ["dashboard.html"] },
    { label: "Assigned courses", href: "pages/ta/courses.html", icon: "book", match: ["courses.html"] },
    { label: "Enrolled students", href: "pages/ta/students.html", icon: "people", match: ["students.html"] },
    { label: "Submission reviews", href: "pages/ta/reviews.html", icon: "file", match: ["reviews.html"] },
    { label: "Q&A inbox", href: "pages/ta/questions.html", icon: "chat", match: ["questions.html"] },
    { label: "Report an issue", href: "pages/ta/report.html", icon: "flag", match: ["report.html"] },
  ],
};

// Checks if the current URL contains any of the given filename patterns.
function matchesPath(patterns, pathname) {
  for (const pattern of patterns) {
    if (pathname.includes(pattern)) {
      return true;
    }
  }
  return false;
}

// Picks a page title for the topbar from <title>, the nav menu, or shared page names.
function getPageTitle(role, pathname) {
  const tabTitle = (document.title || "").split("|")[0].trim();
  if (tabTitle && tabTitle.toLowerCase() !== "page name") {
    return tabTitle;
  }

  const navItems = ROLE_NAV[role] || [];
  for (const item of navItems) {
    if (matchesPath(item.match, pathname)) {
      return item.label;
    }
  }

  if (pathname.includes("notifications.html")) return "Notifications";
  if (pathname.includes("profile.html")) return "Profile";
  if (pathname.includes("denied.html")) return "Access denied";
  return "Dashboard";
}

// Returns true if a sidebar link matches the current page.
function isLinkActive(item, pathname) {
  const sharedPages = ["notifications.html", "profile.html", "denied.html"];
  if (matchesPath(sharedPages, pathname)) {
    return false;
  }
  return matchesPath(item.match, pathname);
}

// Populates an empty <aside class="sidebar"> with brand, role links, term, and sign-out.
function buildSidebar(sidebar, role, rootPrefix, pathname) {
  const navItems = ROLE_NAV[role] || ROLE_NAV.student;
  const roleLabel = formatRoleLabel(role);
  sidebar.setAttribute("aria-label", `${roleLabel} navigation`);

  const brand = document.createElement("a");
  brand.className = "brand";
  brand.href = rootPrefix + navItems[0].href;
  brand.setAttribute("aria-label", "Bright Campus");

  const brandMark = document.createElement("span");
  brandMark.className = "brand-mark";
  brandMark.append(createIcon("book"));

  const brandText = document.createElement("span");
  brandText.textContent = "Bright Campus";
  brand.append(brandMark, brandText);

  const label = document.createElement("div");
  label.className = "label";
  label.textContent = "Workspace";

  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", `${roleLabel} pages`);

  for (const item of navItems) {
    const link = document.createElement("a");
    link.href = rootPrefix + item.href;
    link.title = item.label;

    if (isLinkActive(item, pathname)) {
      link.className = "active";
      link.setAttribute("aria-current", "page");
    }

    const text = document.createElement("span");
    text.textContent = item.label;
    link.append(createIcon(item.icon), text);
    nav.append(link);
  }

  const term = document.createElement("div");
  term.className = "term";
  const termHeading = document.createElement("small");
  termHeading.textContent = "WINTER TERM";
  term.append(termHeading, "2026–27 semester");

  const signout = document.createElement("a");
  signout.className = "signout";
  signout.href = rootPrefix + "index.html";
  signout.title = "Sign out";
  const signoutText = document.createElement("span");
  signoutText.textContent = "Sign out";
  signout.append(createIcon("exit"), signoutText);

  sidebar.replaceChildren(brand, label, nav, term, signout);
}

// Populates an empty <header class="topbar"> with toggle button, title, role badge, and icons.
function buildTopbar(topbar, role, title, rootPrefix) {
  const toggleBtn = document.createElement("button");
  toggleBtn.className = "menu-toggle";
  toggleBtn.type = "button";
  toggleBtn.setAttribute("aria-label", "Toggle sidebar");
  toggleBtn.setAttribute("aria-expanded", "true");
  toggleBtn.append(createIcon("menu"));

  const titleEl = document.createElement("strong");
  titleEl.textContent = title;

  const roleBadge = document.createElement("span");
  roleBadge.className = "badge role";
  roleBadge.textContent = formatRoleLabel(role);

  const bellLink = document.createElement("a");
  bellLink.className = "round";
  bellLink.href = rootPrefix + "pages/notifications.html";
  bellLink.title = "Notifications";
  bellLink.setAttribute("aria-label", "Notifications");
  bellLink.append(createIcon("bell"));

  const avatarLink = document.createElement("a");
  avatarLink.className = "round avatar";
  avatarLink.href = rootPrefix + "pages/profile.html";
  avatarLink.title = "Profile";
  avatarLink.setAttribute("aria-label", "Profile");
  avatarLink.append(createIcon("people"));

  topbar.replaceChildren(toggleBtn, titleEl, roleBadge, bellLink, avatarLink);
}

// Restores the saved sidebar state and connects the collapse toggle button.
function setupSidebarToggle() {
  const wasCollapsed = StorageManager.getSession("sidebarCollapsed", false);
  if (wasCollapsed) {
    document.body.classList.add("collapsed");
  }

  const toggleBtn = document.querySelector(".menu-toggle");
  if (!toggleBtn || toggleBtn.dataset.layoutBound === "true") {
    return;
  }

  toggleBtn.dataset.layoutBound = "true";

  const isOpen = !document.body.classList.contains("collapsed");
  toggleBtn.setAttribute("aria-expanded", String(isOpen));

  toggleBtn.addEventListener("click", () => {
    const isNowCollapsed = document.body.classList.toggle("collapsed");
    StorageManager.setSession("sidebarCollapsed", isNowCollapsed);
    toggleBtn.setAttribute("aria-expanded", String(!isNowCollapsed));
  });
}

// Connects sign-out links to clear the session and return to index.html.
function setupSignoutLinks(rootPrefix) {
  const signoutLinks = document.querySelectorAll(".signout, [data-action='signout']");

  for (const link of signoutLinks) {
    if (link.dataset.layoutBound === "true") continue;

    link.dataset.layoutBound = "true";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      AuthService.logout();
      window.location.href = rootPrefix + "index.html";
    });
  }
}

// Initializes the shared layout (sidebar, topbar, collapse toggle, sign-out, and icons).
export function initLayout(options = {}) {
  const sidebar = document.querySelector(".sidebar");
  const topbar = document.querySelector(".topbar");
  if (!sidebar && !topbar) {
    return null;
  }

  const pathname = window.location.pathname.replaceAll("\\", "/");
  const rootPrefix = getRootPrefix(pathname);
  const currentUser = AuthService.getCurrentUser();

  const role =
    options.role ||
    detectRoleFromPath(pathname) ||
    (currentUser ? currentUser.role : "student");

  const title = options.title || getPageTitle(role, pathname);

  // Only populate empty containers so pages with static HTML keep their existing markup.
  if (sidebar && sidebar.children.length === 0) {
    buildSidebar(sidebar, role, rootPrefix, pathname);
  }

  if (topbar && topbar.children.length === 0) {
    buildTopbar(topbar, role, title, rootPrefix);
  } else if (topbar && options.title) {
    const titleEl = topbar.querySelector("strong");
    if (titleEl) {
      titleEl.textContent = options.title;
    }
  }

  setupSidebarToggle();
  setupSignoutLinks(rootPrefix);
  hydrateIcons(document);

  return { role, title, rootPrefix, user: currentUser };
}

// Auto-initialize when loaded directly in an HTML page with <script type="module">.
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initLayout());
  } else {
    initLayout();
  }
}

export default initLayout;
