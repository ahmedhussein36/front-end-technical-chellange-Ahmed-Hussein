import { messages, saveMessages } from "./state.js";
import { CONFIG } from "./config.js";
import { renderMessages } from "./renderer.js";
import { triggerPendingBotReplyFor } from "./bot.js";

export function updateStatus(index) {
    const msg = messages[index];
    if (!msg || msg.sender !== "user") return;

    setTimeout(() => {
        msg.status = "Delivered";
        saveMessages();
        renderMessages();
    }, CONFIG.statusDeliveredDelay);

    setTimeout(() => {
        msg.status = "Read";
        saveMessages();
        renderMessages();
        triggerPendingBotReplyFor(msg.time);
    }, CONFIG.statusReadDelay);
}
