import {
    messages,
    pendingReplies,
    saveMessages,
    createTypingPlaceholder,
    createBotMessage,
} from "./state.js";
import { renderMessages } from "./renderer.js";
import { CONFIG } from "./config.js";

export function extractNameFromText(userText) {
    const patterns = [
        /my name is\s+([A-Z][a-z]+)/i,
        /i(?:'| a)m\s+([A-Z][a-z]+)/i,
        /^(?:hi|hello)\s+([A-Z][a-z]+)/i,
    ];

    for (const pattern of patterns) {
        const match = userText.match(pattern);
        if (match && match[1]) return match[1];
    }

    return null;
}

export function generateAssistantReply(userText) {
    const name = extractNameFromText(userText) || "there";
    return `Hi ${name}! I'm your assistant Sara. If you need help, please type your question and I'll be happy to help you right away.`;
}

export function scheduleBotReply(userText) {
    const lastUser = messages
        .slice()
        .reverse()
        .find((m) => m.sender === "user");

    if (!lastUser) return;

    const reply = generateAssistantReply(userText);
    pendingReplies[lastUser.time] = reply;
}

export function triggerPendingBotReplyFor(userTime) {
    const reply = pendingReplies[userTime];
    if (!reply) return;

    const typingMsg = createTypingPlaceholder(userTime);
    messages.push(typingMsg);
    saveMessages();
    renderMessages(messages.length - 1, true);

    setTimeout(() => {
        const idx = messages.findIndex(
            (m) => m.typing && m.replyTo === userTime
        );
        if (idx === -1) return;

        const botMsg = createBotMessage(reply);
        botMsg.time = messages[idx].time;
        messages.splice(idx, 1, botMsg);
        saveMessages();
        renderMessages(idx, true);
        delete pendingReplies[userTime];
    }, CONFIG.typingDelay);
}
