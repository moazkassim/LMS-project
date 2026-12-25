# Team standards

## 1. Files and names

- Files: `kebab-case.html/.css` and `kebab-case.js` for pages; classes and services in `PascalCase.js`.
- JavaScript: `camelCase` for variables and functions, `PascalCase` for classes, `UPPER_CASE` for constants.
- CSS classes: `kebab-case`.
- Each page `pages/<role>/<name>.html` has one script `js/pages/<role>-<name>.js`.
- Only edit the files that carry your name. Ask the team lead before editing shared files (`css/`, `js/core/`).

## 2. CSS rules

- Link in this order: `base.css`, `layout.css`, `components.css`, then a page-specific file if needed.
- Use the variables in `base.css`. No hard-coded colors.
- Use an existing class before writing a new one.
- No inline styles (except `--value` on progress bars), no IDs as style selectors, no `!important`.
- Desktop only: no media queries.

| Variable                                               | Use                             |
| ------------------------------------------------------ | ------------------------------- |
| `--primary`, `--primary-dark`, `--primary-soft`        | Brand, hover, light background  |
| `--teal`, `--amber`, `--coral`, `--danger` (+ `-soft`) | Success, warning, accent, error |
| `--bg`, `--surface`, `--text`, `--muted`, `--border`   | Page, cards, text, lines        |
| `--radius`, `--radius-sm`                              | Cards, buttons and inputs       |
| `--font`, `--font-head`                                | Body, headings                  |

## 3. CSS classes

| Use             | Classes                                                                           |
| --------------- | --------------------------------------------------------------------------------- |
| Page heading    | `page-head`, `eyebrow`                                                            |
| Layout          | `stack`, `row`, `between`, `grid` + `cols-2` / `cols-3` / `cols-4` / `with-aside` |
| Box             | `card`, `narrow`                                                                  |
| Buttons         | `btn`, `btn soft`, `btn ghost`, `btn danger`, `link`                              |
| Forms           | `form-grid`, `field`, `field wide`                                                |
| Messages        | `alert` or `badge` + `success` / `warning` / `error`                              |
| Stats and lists | `stat`, `tile`, `item`, `text`                                                    |
| Tables          | `toolbar`, `table-foot`                                                           |
| Progress        | `progress`, `ring`, `bar-row`                                                     |
| Courses         | `course`, `art`, `art large`                                                      |

## 4. HTML rules

- Semantic elements (`main`, `nav`, `section`, `form`, `table`, `button`).
- Every input has a `label`; every image has `alt`.
- Use `button` for actions and `a` for navigation.

Page skeleton:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Page name | Bright Campus</title>
    <link rel="stylesheet" href="../../css/base.css" />
    <link rel="stylesheet" href="../../css/layout.css" />
    <link rel="stylesheet" href="../../css/components.css" />
  </head>
  <body class="app">
    <aside class="sidebar" id="sidebar"></aside>
    <div class="main">
      <header class="topbar" id="topbar"></header>
      <main class="content"></main>
    </div>
    <script type="module" src="../../js/pages/role-name.js"></script>
  </body>
</html>
```

Fonts: add the Inter and Plus Jakarta Sans link from Google Fonts in `head`.
Pages directly in `pages/` use `../` instead of `../../`.

## 5. JavaScript rules

- ES modules, `const` / `let` (no `var`), `===`.
- OOP: data models in `js/models/`, logic in `js/services/`.
- Only `StorageManager` touches `localStorage`; data shapes are in `DATA.md`.
- Flow: event, validate, check permission, service, StorageManager, update UI.
- Every protected page checks the user's role first.
- Show user text with `textContent`, not `innerHTML`.
- No `alert()`; show messages in the page. Remove `console.log` before a Pull Request.

## 6. Git rules

- Branch from `dev`: `feature/<issue-number>-<short-name>`, e.g. `feature/10-admin-users`.
- Commit messages say what changed: `Add user form validation (#10)`.
- One Pull Request per issue, into `dev`, with `Closes #<number>` and a screenshot.
- Pull `dev` before opening the Pull Request. Never push to `main` or `dev` directly.

## 7. Done means

- Works with Live Server, no console errors.
- Invalid input is rejected with a clear message.
- Data is still there after a refresh.
- The wrong role cannot use the page.
