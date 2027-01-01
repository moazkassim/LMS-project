// Owner: moazkassim | Issue: #5
// Simple reusable validation helpers for forms and backup files.

import { DOMAIN_KEYS } from "./StorageManager.js";

export const VALID_ROLES = ["admin", "instructor", "ta", "student"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s().-]{6,20}$/;

// --- Basic field validators ---

// Returns true if the text is not empty after trimming spaces.
export function isNonEmpty(value) {
  return typeof value === "string" && value.trim().length > 0;
}

// Returns true if the text has at least `min` characters (ignoring outer spaces).
export function hasMinLength(value, min) {
  return typeof value === "string" && value.trim().length >= min;
}

// Returns true if the string looks like a valid email address.
export function isValidEmail(email) {
  return typeof email === "string" && EMAIL_PATTERN.test(email.trim());
}

// Returns true if the password has at least `minLength` characters.
export function isValidPassword(password, minLength = 6) {
  return typeof password === "string" && password.length >= minLength;
}

// Returns true if the URL starts with http:// or https://.
// Set `optional` to true to allow empty values.
export function isValidUrl(value, optional = false) {
  if (!isNonEmpty(value)) return optional;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

// Returns true if the phone number has valid digits/symbols.
// Set `optional` to true to allow empty values.
export function isValidPhone(value, optional = false) {
  if (!isNonEmpty(value)) return optional;
  return PHONE_PATTERN.test(value.trim());
}

// Returns true if the value is a number greater than 0.
export function isPositiveNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0;
}

// Returns true if the string can be parsed as a valid date.
export function isValidDate(value) {
  if (!isNonEmpty(value)) return false;
  return !Number.isNaN(Date.parse(value));
}

// Returns true if both dates are valid and endDate is on or after startDate.
export function isDateRangeValid(startDate, endDate) {
  if (!isValidDate(startDate) || !isValidDate(endDate)) return false;
  return Date.parse(endDate) >= Date.parse(startDate);
}

// --- Shared form & backup validators ---

// Validates email and password on the login form.
export function validateLogin(email, password) {
  const errors = {};

  if (!isNonEmpty(email)) {
    errors.email = "Enter your campus email address.";
  } else if (!isValidEmail(email)) {
    errors.email = "Enter a valid campus email.";
  }

  if (!isNonEmpty(password)) {
    errors.password = "Enter your password.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// Validates editable fields on the user profile form.
export function validateProfile(data = {}) {
  const errors = {};

  if (!hasMinLength(data.fullName, 2)) {
    errors.fullName = "Full name must be at least 2 characters.";
  }
  if (!isValidPhone(data.phone, true)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!isValidUrl(data.imageUrl, true)) {
    errors.imageUrl = "Profile image URL must start with http:// or https://.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// Checks that an uploaded backup JSON object contains valid LMS collections.
export function validateBackupPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { valid: false, error: "Backup file must contain a JSON object." };
  }

  const source = payload.data && typeof payload.data === "object" ? payload.data : payload;
  const collections = [];

  for (const key of DOMAIN_KEYS) {
    if (Array.isArray(source[key])) {
      collections.push(key);
    }
  }

  if (collections.length === 0) {
    return {
      valid: false,
      error: "Backup JSON does not include any recognized LMS data collections.",
    };
  }

  if (source.users) {
    for (const user of source.users) {
      const hasValidId = user && isNonEmpty(String(user.id || ""));
      const hasValidEmail = user && isValidEmail(user.email || "");
      if (!hasValidId || !hasValidEmail) {
        return { valid: false, error: "Backup users list contains invalid user records." };
      }
    }
  }

  return { valid: true, error: "", collections };
}
