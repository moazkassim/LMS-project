// Owner: moazkassim | Issue: #5
// Shared inline SVG icons used across the Bright Campus UI.

const SVG_NS = "http://www.w3.org/2000/svg";

// SVG shapes for each icon name (24x24 viewBox).
export const ICON_PATHS = {
  home:
    '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>' +
    '<polyline points="9 22 9 12 15 12 15 22"></polyline>',
  grid:
    '<rect x="3" y="3" width="7" height="7" rx="1"></rect>' +
    '<rect x="14" y="3" width="7" height="7" rx="1"></rect>' +
    '<rect x="14" y="14" width="7" height="7" rx="1"></rect>' +
    '<rect x="3" y="14" width="7" height="7" rx="1"></rect>',
  book:
    '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>' +
    '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>',
  file:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
    '<polyline points="14 2 14 8 20 8"></polyline>' +
    '<line x1="16" y1="13" x2="8" y2="13"></line>' +
    '<line x1="16" y1="17" x2="8" y2="17"></line>',
  clock:
    '<circle cx="12" cy="12" r="9"></circle>' +
    '<polyline points="12 7 12 12 15 15"></polyline>',
  chart:
    '<line x1="6" y1="20" x2="6" y2="14"></line>' +
    '<line x1="12" y1="20" x2="12" y2="4"></line>' +
    '<line x1="18" y1="20" x2="18" y2="10"></line>',
  medal:
    '<circle cx="12" cy="8" r="6"></circle>' +
    '<path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"></path>',
  people:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>' +
    '<circle cx="9" cy="7" r="4"></circle>' +
    '<path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>' +
    '<path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  check: '<polyline points="20 6 9 17 4 12"></polyline>',
  bell:
    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path>' +
    '<path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',
  gear:
    '<line x1="4" y1="21" x2="4" y2="14"></line>' +
    '<line x1="4" y1="10" x2="4" y2="3"></line>' +
    '<line x1="12" y1="21" x2="12" y2="12"></line>' +
    '<line x1="12" y1="8" x2="12" y2="3"></line>' +
    '<line x1="20" y1="21" x2="20" y2="16"></line>' +
    '<line x1="20" y1="12" x2="20" y2="3"></line>' +
    '<line x1="1" y1="14" x2="7" y2="14"></line>' +
    '<line x1="9" y1="8" x2="15" y2="8"></line>' +
    '<line x1="17" y1="16" x2="23" y2="16"></line>',
  chat:
    '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>',
  flag:
    '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>' +
    '<line x1="4" y1="22" x2="4" y2="15"></line>',
  exit:
    '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>' +
    '<polyline points="16 17 21 12 16 7"></polyline>' +
    '<line x1="21" y1="12" x2="9" y2="12"></line>',
  menu:
    '<line x1="3" y1="6" x2="21" y2="6"></line>' +
    '<line x1="3" y1="12" x2="21" y2="12"></line>' +
    '<line x1="3" y1="18" x2="21" y2="18"></line>',
  lock:
    '<rect x="3" y="11" width="18" height="11" rx="2"></rect>' +
    '<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
  chev: '<polyline points="9 18 15 12 9 6"></polyline>',
  arrow:
    '<line x1="5" y1="12" x2="19" y2="12"></line>' +
    '<polyline points="12 5 19 12 12 19"></polyline>',
  play: '<polygon points="6 4 20 12 6 20 6 4"></polygon>',
  plus:
    '<line x1="12" y1="5" x2="12" y2="19"></line>' +
    '<line x1="5" y1="12" x2="19" y2="12"></line>',
  cal:
    '<rect x="3" y="4" width="18" height="18" rx="2"></rect>' +
    '<line x1="16" y1="2" x2="16" y2="6"></line>' +
    '<line x1="8" y1="2" x2="8" y2="6"></line>' +
    '<line x1="3" y1="10" x2="21" y2="10"></line>',
  search:
    '<circle cx="11" cy="11" r="8"></circle>' +
    '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
  down: '<polyline points="6 9 12 15 18 9"></polyline>',
};

// Creates and returns an inline <svg> DOM element for the requested icon name.
export function createIcon(name, className = "icon") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = ICON_PATHS[name] || ICON_PATHS.file;
  return svg;
}

// Finds every element with [data-icon="name"] and inserts its SVG icon.
export function hydrateIcons(root = document) {
  const slots = root.querySelectorAll("[data-icon]");

  for (const slot of slots) {
    if (slot.querySelector("svg")) continue;
    const iconName = slot.getAttribute("data-icon");
    const iconClass = slot.getAttribute("data-icon-class") || "icon";
    slot.replaceChildren(createIcon(iconName, iconClass));
  }
}

export default createIcon;
