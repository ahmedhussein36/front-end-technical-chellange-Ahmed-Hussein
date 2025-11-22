import { CONFIG } from "./config.js";
import { DOM } from "./dom.js";

export function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(CONFIG.themeKey, theme);

    if (DOM.themeLabel) {
        DOM.themeLabel.textContent = isDark ? "☾" : "☼";
    }
}

export function initTheme() {
    const saved = localStorage.getItem(CONFIG.themeKey);
    const isDark = saved
        ? saved === "dark"
        : window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(isDark ? "dark" : "light");
}
