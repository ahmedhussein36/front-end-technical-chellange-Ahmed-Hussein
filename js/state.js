import { CONFIG } from "./config.js";

export let messages = JSON.parse(localStorage.getItem(CONFIG.sessionKey)) || [];
export const pendingReplies = {};

export function saveMessages() {
    localStorage.setItem(CONFIG.sessionKey, JSON.stringify(messages));
}

export function createMessage(text) {
    return {
        sender: "user",
        text,
        status: "sent",
        time: Date.now(),
    };
}

export function createBotMessage(text) {
    return {
        sender: "bot",
        text,
        status: "",
        time: Date.now(),
    };
}

export function createTypingPlaceholder(userTime) {
    return {
        sender: "bot",
        typing: true,
        replyTo: userTime,
        time: Date.now(),
    };
}
