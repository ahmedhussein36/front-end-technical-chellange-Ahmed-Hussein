import { DOM } from "./dom.js";
import { createElement, formatTime } from "./utils.js";
import { messages } from "./state.js";

export function buildAvatar(sender) {
    const avatar = createElement("div", `avatar ${sender}`);
    const img = createElement("img");

    if (sender === "bot") {
        img.src = "/assets/avatar.jpg";
        img.alt = "sara-avatar";
    } else {
        img.src = "/assets/user-avatar.avif";
        img.alt = "user-avatar";
    }

    img.width = "30";
    avatar.appendChild(img);
    return avatar;
}

export function buildTypingIndicator() {
    const container = createElement("div", "typing-container");
    for (let i = 0; i < 3; i++) {
        container.appendChild(createElement("span", "typing-dot"));
    }
    return container;
}

export function buildMessageBubble(msg, isHighlighted) {
    const bubble = createElement("div", `message ${msg.sender}`);
    if (isHighlighted) bubble.classList.add("bubble-in");

    if (msg.typing) {
        bubble.appendChild(buildTypingIndicator());
    } else {
        const text = createElement("p", null, msg.text);
        const time = createElement("span", "time", formatTime(msg.time));
        bubble.appendChild(text);
        bubble.appendChild(time);
    }

    return bubble;
}

export function buildMessageContent(msg, bubble) {
    const content = createElement("div", "message-content");
    content.appendChild(bubble);

    if (msg.sender === "user") {
        const status = createElement("div", "status", msg.status);
        content.appendChild(status);
    }

    return content;
}

export function buildMessageWrapper(msg, isHighlighted) {
    const wrapper = createElement("div", `message-wrapper ${msg.sender}`);
    const bubble = buildMessageBubble(msg, isHighlighted);
    const content = buildMessageContent(msg, bubble);
    const avatar = buildAvatar(msg.sender);

    if (msg.sender === "user") {
        wrapper.appendChild(content);
        wrapper.appendChild(avatar);
    } else {
        wrapper.appendChild(avatar);
        wrapper.appendChild(content);
    }

    return wrapper;
}

export function renderMessages(highlightIndex = -1, autoScroll = false) {
    if (!DOM.messagesContainer) return;
    DOM.messagesContainer.innerHTML = "";
    const frag = document.createDocumentFragment();

    messages.forEach((msg, idx) => {
        const isHighlighted = idx === highlightIndex;
        const wrapper = buildMessageWrapper(msg, isHighlighted);
        frag.appendChild(wrapper);
    });

    DOM.messagesContainer.appendChild(frag);

    if (autoScroll) {
        DOM.messagesContainer.scrollTo?.({
            top: DOM.messagesContainer.scrollHeight,
            behavior: "smooth",
        });
    }
}
