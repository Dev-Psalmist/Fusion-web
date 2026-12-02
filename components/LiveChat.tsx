"use client";

import { WhatsApp } from "./icons";
import { whatsappLink } from "@/lib/menu";

/**
 * Straight to the kitchen. The old on-page concierge answered with canned
 * replies and then asked you to open WhatsApp anyway, so the button now
 * opens the WhatsApp line itself, where someone actually replies.
 */
const MESSAGE =
  "Hi Fusion! I'm on your website and I'd like to order. Can you help me?";

export default function LiveChat() {
  return (
    <a
      className="chat-fab"
      href={whatsappLink(MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Fusion on WhatsApp"
    >
      <WhatsApp size={18} />
      <span>Chat with us</span>
      <i className="chat-fab__dot" />
    </a>
  );
}
