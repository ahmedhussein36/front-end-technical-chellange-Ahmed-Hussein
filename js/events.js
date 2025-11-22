import { DOM } from "./dom.js";
import { sendMessage, updateSendButtonState } from "./actions.js";
import { applyTheme } from "./theme.js";

export function attachEventListeners() {
    if (!DOM.sendBtn) return;

    DOM.sendBtn.addEventListener("click", sendMessage);

    if (DOM.input) {
        DOM.input.addEventListener("keyup", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        DOM.input.addEventListener("input", updateSendButtonState);
    }

    if (DOM.themeToggle) {
        DOM.themeToggle.addEventListener("change", (e) => {
            applyTheme(e.target.checked ? "dark" : "light");
        });
    }
}
