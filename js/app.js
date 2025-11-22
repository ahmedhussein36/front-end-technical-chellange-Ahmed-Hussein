import { initTheme } from "./theme.js";
import { updateSendButtonState } from "./actions.js";
import { renderMessages } from "./renderer.js";
import { DOM } from "./dom.js";
import { attachEventListeners } from "./events.js";

export function initApp() {
    initTheme();
    updateSendButtonState();
    renderMessages();
    if (DOM.messagesContainer) {
        DOM.messagesContainer.scrollTop = DOM.messagesContainer.scrollHeight;
    }
    attachEventListeners();
}

initApp();
