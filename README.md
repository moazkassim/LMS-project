# Bright Campus — LMS Project

Client-side Learning Management System (**Bright Campus**) built with semantic HTML, modular CSS, and ES-module JavaScript for desktop (`1280px+`) viewports.

See [STANDARDS.md](STANDARDS.md) for coding conventions and [docs/DATA.md](docs/DATA.md) for the authoritative data contract.

---

## Running Locally

Open the repository with **VS Code Live Server** or any static HTTP server from the repository root so ES modules (`type="module"`) load correctly:

```bash
npx serve .
# or
python3 -m http.server 5500
```

Then open `index.html`.

### Demo Accounts (Seeded Automatically)

All seeded accounts use password `password123` (or click a Demo Account button on `index.html`):

| Role | Name | Email | Status |
| --- | --- | --- | --- |
| **Student** | Maya Chen | `maya.chen@brightcampus.edu` | Active |
| **Admin** | Sam Carter | `sam.carter@brightcampus.edu` | Active |
| **Instructor** | Leah Brooks | `leah.brooks@brightcampus.edu` | Active |
| **Teaching assistant** | Noah Patel | `noah.patel@brightcampus.edu` | Active |
| **Student (inactive test)** | Jordan Reed | `jordan.reed@brightcampus.edu` | Inactive |

---

## LocalStorage Contract (`lms.*`)

All persisted application data uses the **`lms.<key>`** prefix defined in [docs/DATA.md](docs/DATA.md). Every domain record includes a unique string `id`.

> **Mandatory Team Rule:** Never call `localStorage.getItem()`, `localStorage.setItem()`, `localStorage.removeItem()`, or `sessionStorage.*` directly in any page script or service. **Every read and write must go through `StorageManager`** (`js/core/StorageManager.js`).

### Approved Storage Keys

| LocalStorage Key | `STORAGE_KEYS` Constant | Purpose | Data Structure |
| --- | --- | --- | --- |
| `lms.users` | `STORAGE_KEYS.USERS` | All campus accounts | `Array<{ id, fullName, email, password, role, isActive, phone, imageUrl, contact }>` |
| `lms.categories` | `STORAGE_KEYS.CATEGORIES` | Course categories | `Array<{ id, name, description }>` |
| `lms.courses` | `STORAGE_KEYS.COURSES` | Courses & teaching team | `Array<{ id, title, description, categoryId, instructorId, taIds[], taCanGrade, capacity, startDate, endDate, image, isPublished }>` |
| `lms.enrollments` | `STORAGE_KEYS.ENROLLMENTS` | Student enrollment requests | `Array<{ id, studentId, courseId, date, status }>` (`pending` \| `approved` \| `rejected`) |
| `lms.modules` | `STORAGE_KEYS.MODULES` | Course modules | `Array<{ id, courseId, title, description, order }>` |
| `lms.lessons` | `STORAGE_KEYS.LESSONS` | Lessons inside modules | `Array<{ id, moduleId, title, description, order, content, videoUrl, pdfUrl, links[], duration }>` |
| `lms.progress` | `STORAGE_KEYS.PROGRESS` | Completed lessons per student | `Array<{ id, studentId, lessonId, completedAt }>` |
| `lms.assignments` | `STORAGE_KEYS.ASSIGNMENTS` | Course assignments | `Array<{ id, courseId, title, description, deadline, maxGrade, links[] }>` |
| `lms.submissions` | `STORAGE_KEYS.SUBMISSIONS` | Student submissions & grades | `Array<{ id, assignmentId, studentId, answer, url, submittedAt, feedback, proposedGrade, grade, isPublished }>` |
| `lms.exams` | `STORAGE_KEYS.EXAMS` | Course exams & question banks | `Array<{ id, courseId, title, duration, start, end, instructions, questions[{ id, type, prompt, options[], correct, marks }] }>` |
| `lms.attempts` | `STORAGE_KEYS.ATTEMPTS` | Student exam attempts | `Array<{ id, examId, studentId, answers, startedAt, submittedAt, score, isPublished }>` |
| `lms.announcements` | `STORAGE_KEYS.ANNOUNCEMENTS` | Campus-wide (`courseId: null`) or course updates | `Array<{ id, courseId, title, message, date, status }>` |
| `lms.notifications` | `STORAGE_KEYS.NOTIFICATIONS` | Per-user alerts & reminders | `Array<{ id, userId, type, text, date, isRead }>` |
| `lms.questions` | `STORAGE_KEYS.QUESTIONS` | Course/lesson Q&A threads | `Array<{ id, courseId, lessonId, studentId, text, reply, repliedBy, date }>` |
| `lms.issues` | `STORAGE_KEYS.ISSUES` | TA-reported student concerns | `Array<{ id, courseId, studentId, taId, type, notes, date }>` |
| `lms.session` | `STORAGE_KEYS.SESSION` | Active signed-in user session | `{ userId, email, fullName, role, loggedInAt }` (or removed when signed out) |

### SessionStorage Keys (Transient UI State)

Accessed via `StorageManager.getSession` / `setSession` / `removeSession`:

- `lms.sidebarCollapsed` — remembers desktop sidebar collapse state (`boolean`) during the browser session.
- `lms.redirectAfterLogin` — stores attempted path when an unauthenticated user is redirected to `index.html`.
- `lms.deniedContext` — stores attempted path and required role when redirected to `pages/denied.html`.

---

## Using `StorageManager`

Import `StorageManager` and `STORAGE_KEYS` from `js/core/StorageManager.js` (adjust `../` depth for your file):

```js
import { StorageManager, STORAGE_KEYS } from "../core/StorageManager.js";

// 1. Check if a key exists
if (!StorageManager.exists(STORAGE_KEYS.COURSES)) {
  // Handled automatically by seedDatabase()
}

// 2. Retrieve all records in a collection (always returns an Array safely)
const courses = StorageManager.getAll(STORAGE_KEYS.COURSES);

// 3. Retrieve a single record by ID
const designCourse = StorageManager.getById(STORAGE_KEYS.COURSES, "crs-design-101");

// 4. Add a new record (auto-generates `id` if omitted)
const created = StorageManager.add(STORAGE_KEYS.CATEGORIES, {
  name: "Accessibility",
  description: "Inclusive design and WCAG best practices.",
});

// 5. Update a record by ID
StorageManager.updateById(STORAGE_KEYS.CATEGORIES, created.id, {
  description: "Updated description.",
});

// 6. Remove a record by ID
StorageManager.deleteById(STORAGE_KEYS.CATEGORIES, created.id);

// 7. Generic key operations (for single values or objects)
StorageManager.set("custom_pref", { compact: true });
const pref = StorageManager.get("custom_pref", { compact: false });
StorageManager.remove("custom_pref");

// 8. Temporary SessionStorage values (cleared when the browser tab closes)
StorageManager.setSession("sidebarCollapsed", true);
const isCollapsed = StorageManager.getSession("sidebarCollapsed", false);
StorageManager.removeSession("sidebarCollapsed");
```

---

## Shared Foundation Modules

| File | Responsibility |
| --- | --- |
| `js/core/StorageManager.js` | Simple LocalStorage & SessionStorage CRUD and safe JSON parsing (`lms.*` keys) |
| `js/core/seed.js` | Idempotent `seedDatabase()` populating all 15 `lms.*` keys without overwriting existing user data |
| `js/core/validators.js` | Reusable field and entity validators matching `docs/DATA.md` |
| `js/services/AuthService.js` | Sign in, demo-role sign in, inactive check, profile updates, sign out (`lms.session`) |
| `js/core/Guard.js` | `Guard.requireAuth()` and `Guard.requireRole(roleOrRoles)` protecting role pages |
| `js/core/layout.js` | Renders shared `.sidebar` and `.topbar` (compatible with `#sidebar`/`#topbar` and class-only shells), active nav highlighting, sidebar collapse toggle, sign-out wiring |
| `js/core/icons.js` | Consistent inline SVG icon registry (`createIcon(name)` and `hydrateIcons()`) |
| `js/core/ui.js` | Safe DOM helpers (`createEl`, `showAlert`, `hideAlert`, `setFieldError`, `clearFormErrors`, `formatRoleLabel`) |

### Protecting a Page with `Guard` and `layout.js`

```js
import { Guard } from "../core/Guard.js";
import { initLayout } from "../core/layout.js";

const currentUser = Guard.requireRole("instructor");
if (currentUser) {
  initLayout({ role: currentUser.role, title: "Assignments" });
}
```

---

## Team Rules for Shared Storage & Foundation

1. **Always use `StorageManager`** — never call `localStorage` or `sessionStorage` directly.
2. **Never invent duplicate storage keys** — use `STORAGE_KEYS` constants matching `docs/DATA.md`.
3. **Never change a record schema silently** — discuss schema updates with the team and update `docs/DATA.md` + `validators.js` + `seed.js` together.
4. **Always validate before saving** — use `js/core/validators.js` before calling `StorageManager.add` / `updateById`.
5. **Always protect role pages** — call `Guard.requireRole(...)` at the top of protected page scripts.
6. **Keep rendering safe** — display user-provided text with `textContent`, never `innerHTML`.

---

## Running Foundation Tests

```bash
node tests/core.test.js
```
