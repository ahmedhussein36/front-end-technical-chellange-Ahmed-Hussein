import { DOM } from "./dom.js";
import { messages, createMessage, saveMessages } from "./state.js";
import { renderMessages } from "./renderer.js";
import { updateStatus as updateStatusInternal } from "./status.js";
import { scheduleBotReply } from "./bot.js";

export function updateSendButtonState() {
    if (!DOM.input || !DOM.sendBtn) return;
    const isEmpty = DOM.input.value.trim() === "";
    DOM.sendBtn.classList.toggle("active", !isEmpty);
    DOM.sendBtn.classList.toggle("disabled", isEmpty);
}

export function sendMessage() {
    if (!DOM.input) return;
    const text = DOM.input.value.trim();
    if (!text) return;

    const msg = createMessage(text);
    messages.push(msg);
    saveMessages();

    renderMessages(messages.length - 1, true);
    updateStatusInternal(messages.length - 1);

    DOM.input.value = "";
    updateSendButtonState();
    scheduleBotReply(text);
}
