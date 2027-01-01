// Owner: moazkassim | Issue: #6
// Simple LocalStorage and SessionStorage helper using the `lms.*` prefix (docs/DATA.md).

export const STORAGE_PREFIX = "lms.";

export const STORAGE_KEYS = {
  USERS: "users",
  CATEGORIES: "categories",
  COURSES: "courses",
  ENROLLMENTS: "enrollments",
  MODULES: "modules",
  LESSONS: "lessons",
  PROGRESS: "progress",
  ASSIGNMENTS: "assignments",
  SUBMISSIONS: "submissions",
  EXAMS: "exams",
  ATTEMPTS: "attempts",
  ANNOUNCEMENTS: "announcements",
  NOTIFICATIONS: "notifications",
  QUESTIONS: "questions",
  ISSUES: "issues",
  SESSION: "session",
};

// The 15 main LMS data collections stored as arrays in LocalStorage.
export const DOMAIN_KEYS = [
  STORAGE_KEYS.USERS,
  STORAGE_KEYS.CATEGORIES,
  STORAGE_KEYS.COURSES,
  STORAGE_KEYS.ENROLLMENTS,
  STORAGE_KEYS.MODULES,
  STORAGE_KEYS.LESSONS,
  STORAGE_KEYS.PROGRESS,
  STORAGE_KEYS.ASSIGNMENTS,
  STORAGE_KEYS.SUBMISSIONS,
  STORAGE_KEYS.EXAMS,
  STORAGE_KEYS.ATTEMPTS,
  STORAGE_KEYS.ANNOUNCEMENTS,
  STORAGE_KEYS.NOTIFICATIONS,
  STORAGE_KEYS.QUESTIONS,
  STORAGE_KEYS.ISSUES,
];

// Adds the "lms." prefix if it is not already there.
function buildKey(key) {
  const cleanKey = String(key || "").trim();
  if (cleanKey === "") {
    throw new Error("StorageManager: key must be a non-empty string.");
  }
  if (cleanKey.startsWith(STORAGE_PREFIX)) {
    return cleanKey;
  }
  return STORAGE_PREFIX + cleanKey;
}

// Creates a simple unique ID for a new record (example: "users-1735600000000-4821").
function createId(key) {
  const shortName = buildKey(key).replace(STORAGE_PREFIX, "");
  const randomNumber = Math.floor(Math.random() * 100000);
  return `${shortName}-${Date.now()}-${randomNumber}`;
}

// Safely reads and parses JSON from LocalStorage or SessionStorage.
function readStorage(storage, key, fallback) {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(buildKey(key));
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

// Safely converts a value to JSON and saves it to LocalStorage or SessionStorage.
function writeStorage(storage, key, value) {
  if (!storage) return false;
  try {
    storage.setItem(buildKey(key), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export class StorageManager {
  // --- Basic LocalStorage methods ---

  // Returns true if a key is already saved in LocalStorage.
  static exists(key) {
    if (typeof localStorage === "undefined") return false;
    return localStorage.getItem(buildKey(key)) !== null;
  }

  // Reads a value from LocalStorage, or returns `fallback` if missing or invalid JSON.
  static get(key, fallback = null) {
    if (typeof localStorage === "undefined") return fallback;
    return readStorage(localStorage, key, fallback);
  }

  // Saves any value (object, array, string, boolean) to LocalStorage as JSON.
  static set(key, value) {
    if (typeof localStorage === "undefined") return false;
    return writeStorage(localStorage, key, value);
  }

  // Deletes a key from LocalStorage.
  static remove(key) {
    if (typeof localStorage === "undefined") return false;
    localStorage.removeItem(buildKey(key));
    return true;
  }

  // --- Collection CRUD helpers (for arrays of records with an `id`) ---

  // Returns all records in a collection as an array.
  static getAll(key) {
    const items = StorageManager.get(key, []);
    return Array.isArray(items) ? items : [];
  }

  // Finds a single record by its `id`, or returns null if not found.
  static getById(key, id) {
    const items = StorageManager.getAll(key);
    for (const item of items) {
      if (item && String(item.id) === String(id)) {
        return item;
      }
    }
    return null;
  }

  // Adds a new record to a collection (auto-generates an `id` if missing).
  static add(key, record) {
    const items = StorageManager.getAll(key);
    const newRecord = {
      id: record && record.id ? String(record.id) : createId(key),
      ...record,
    };
    items.push(newRecord);
    StorageManager.set(key, items);
    return newRecord;
  }

  // Updates an existing record by `id` and returns the updated record (or null).
  static updateById(key, id, updates) {
    const items = StorageManager.getAll(key);
    for (let i = 0; i < items.length; i++) {
      if (items[i] && String(items[i].id) === String(id)) {
        items[i] = { ...items[i], ...updates, id: items[i].id };
        StorageManager.set(key, items);
        return items[i];
      }
    }
    return null;
  }

  // Deletes a record by `id` and returns true if a record was removed.
  static deleteById(key, id) {
    const items = StorageManager.getAll(key);
    const remaining = items.filter((item) => !item || String(item.id) !== String(id));
    if (remaining.length === items.length) {
      return false;
    }
    StorageManager.set(key, remaining);
    return true;
  }

  // --- SessionStorage methods (temporary data cleared when the tab closes) ---

  // Reads a temporary value from SessionStorage.
  static getSession(key, fallback = null) {
    if (typeof sessionStorage === "undefined") return fallback;
    return readStorage(sessionStorage, key, fallback);
  }

  // Saves a temporary value to SessionStorage.
  static setSession(key, value) {
    if (typeof sessionStorage === "undefined") return false;
    return writeStorage(sessionStorage, key, value);
  }

  // Deletes a temporary value from SessionStorage.
  static removeSession(key) {
    if (typeof sessionStorage === "undefined") return false;
    sessionStorage.removeItem(buildKey(key));
    return true;
  }
}

export default StorageManager;
