// Owner: moazkassim | Issue: #7
// Handles login, logout, current session lookup, and profile updates via StorageManager.

import { StorageManager, STORAGE_KEYS } from "../core/StorageManager.js";
import { seedDatabase } from "../core/seed.js";
import { validateLogin, validateProfile } from "../core/validators.js";

const DEMO_EMAIL_BY_ROLE = {
  student: "maya.chen@brightcampus.edu",
  admin: "sam.carter@brightcampus.edu",
  instructor: "leah.brooks@brightcampus.edu",
  ta: "noah.patel@brightcampus.edu",
};

export const ROLE_DASHBOARD_MAP = {
  admin: "pages/admin/dashboard.html",
  instructor: "pages/instructor/dashboard.html",
  ta: "pages/ta/dashboard.html",
  student: "pages/student/dashboard.html",
};

// Saves the signed-in user's session object in LocalStorage.
function saveSession(user) {
  const session = {
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    loggedInAt: new Date().toISOString(),
  };
  StorageManager.set(STORAGE_KEYS.SESSION, session);
  return session;
}

// Finds a user in `lms.users` by email (case-insensitive).
function findUserByEmail(email) {
  const targetEmail = email.trim().toLowerCase();
  const users = StorageManager.getAll(STORAGE_KEYS.USERS);

  for (const user of users) {
    if (user && typeof user.email === "string" && user.email.trim().toLowerCase() === targetEmail) {
      return user;
    }
  }
  return null;
}

export class AuthService {
  // Makes sure the starter demo data exists in LocalStorage.
  static ensureSeeded() {
    seedDatabase();
  }

  // Returns the saved session object, or null if nobody is signed in.
  static getSession() {
    AuthService.ensureSeeded();
    const session = StorageManager.get(STORAGE_KEYS.SESSION, null);
    if (!session || !session.userId) {
      return null;
    }
    return session;
  }

  // Returns the full user record for the currently signed-in account (or null).
  static getCurrentUser() {
    const session = AuthService.getSession();
    if (!session) return null;

    const user = StorageManager.getById(STORAGE_KEYS.USERS, session.userId);
    if (!user || user.isActive === false) {
      StorageManager.remove(STORAGE_KEYS.SESSION);
      return null;
    }
    return user;
  }

  // Signs in a user with email and password and saves their session.
  static login(email, password) {
    AuthService.ensureSeeded();

    const check = validateLogin(email, password);
    if (!check.valid) {
      return {
        ok: false,
        code: "EMPTY_FIELDS",
        title: "Missing credentials",
        error: "Enter both your campus email and password to continue.",
        errors: check.errors,
      };
    }

    const user = findUserByEmail(email);
    if (!user || user.password !== password) {
      return {
        ok: false,
        code: "INVALID_CREDENTIALS",
        title: "Wrong credentials",
        error: "Email or password is incorrect. Check your details and try again.",
        errors: {},
      };
    }

    if (user.isActive === false) {
      return {
        ok: false,
        code: "INACTIVE_ACCOUNT",
        title: "Account inactive",
        error: "This campus account is deactivated. Contact your campus administrator for help.",
        errors: {},
      };
    }

    const session = saveSession(user);
    return { ok: true, user, session };
  }

  // Signs in immediately as one of the seeded demo accounts (student, admin, instructor, ta).
  static loginAsDemoRole(role) {
    AuthService.ensureSeeded();
    const roleName = String(role || "").toLowerCase();
    const demoEmail = DEMO_EMAIL_BY_ROLE[roleName];

    let user = demoEmail ? findUserByEmail(demoEmail) : null;
    if (!user || user.isActive === false) {
      const users = StorageManager.getAll(STORAGE_KEYS.USERS);
      user = users.find((u) => u && u.role === roleName && u.isActive !== false) || null;
    }

    if (!user) {
      return { ok: false, error: `No active demo account found for role "${role}".` };
    }

    const session = saveSession(user);
    return { ok: true, user, session };
  }

  // Clears the current user session.
  static logout() {
    StorageManager.remove(STORAGE_KEYS.SESSION);
    return true;
  }

  // Validates and saves profile changes for the currently signed-in user.
  static updateCurrentProfile(changes) {
    const user = AuthService.getCurrentUser();
    if (!user) {
      return { ok: false, error: "You must be signed in to update your profile.", errors: {} };
    }

    const nextProfile = {
      fullName: changes.fullName !== undefined ? changes.fullName.trim() : user.fullName,
      phone: changes.phone !== undefined ? changes.phone.trim() : user.phone || "",
      imageUrl: changes.imageUrl !== undefined ? changes.imageUrl.trim() : user.imageUrl || "",
      contact: changes.contact !== undefined ? changes.contact.trim() : user.contact || "",
    };

    const validation = validateProfile(nextProfile);
    if (!validation.valid) {
      return {
        ok: false,
        error: "Please fix the highlighted profile fields.",
        errors: validation.errors,
      };
    }

    const updatedUser = StorageManager.updateById(STORAGE_KEYS.USERS, user.id, nextProfile);
    if (!updatedUser) {
      return { ok: false, error: "The requested record could not be saved.", errors: {} };
    }

    saveSession(updatedUser);
    return { ok: true, user: updatedUser };
  }

  // Returns the dashboard URL for a given role.
  static getDashboardPath(role, rootPrefix = "") {
    const page = ROLE_DASHBOARD_MAP[role] || "index.html";
    return rootPrefix + page;
  }
}

export default AuthService;
