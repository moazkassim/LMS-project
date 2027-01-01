// Owner: moazkassim | Issue: Profile and Access Denied

import { AuthService } from "../services/AuthService.js";
import { Guard } from "../core/Guard.js";
import { initLayout } from "../core/layout.js";
import { formatRoleLabel } from "../core/ui.js";

const user = Guard.requireAuth({ redirect: false });
const role = user ? user.role : "student";
const rootPrefix = Guard.getRootPrefix();

initLayout({ role, title: "Access denied" });

const subtitle = document.getElementById("denied-subtitle");
const backLink = document.getElementById("back-dashboard-link");
const switchRoleBtn = document.getElementById("switch-role-btn");

const roleNameLower = formatRoleLabel(role).toLowerCase();
subtitle.textContent = `Your ${roleNameLower} role does not have access to this workspace.`;
backLink.href = user
  ? AuthService.getDashboardPath(user.role, rootPrefix)
  : `${rootPrefix}index.html`;

switchRoleBtn.addEventListener("click", () => {
  AuthService.logout();
  window.location.href = `${rootPrefix}index.html`;
});
