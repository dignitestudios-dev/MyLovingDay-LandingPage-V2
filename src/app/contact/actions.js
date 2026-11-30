"use server";

import { topics } from "./topics";

const clean = (value, max) => String(value ?? "").trim().slice(0, max);

// Messages are delivered to CONTACT_WEBHOOK_URL as JSON (a form service or your own endpoint).
// Until that is set, the visitor is told the truth and offered a ready-written email instead.
export async function sendMessage(previous, formData) {
  const values = {
    name: clean(formData.get("name"), 100),
    email: clean(formData.get("email"), 200),
    topic: clean(formData.get("topic"), 40),
    message: clean(formData.get("message"), 4000),
  };
  const attempt = (previous?.attempt ?? 0) + 1;

  // Honeypot: people never see this field, so anything in it is a bot.
  if (formData.get("company")) return { status: "sent", attempt };

  const errors = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter an email address like name@example.com.";
  if (!topics.includes(values.topic)) errors.topic = "Choose what this is about.";
  if (values.message.length < 10) errors.message = "Write at least 10 characters so we can help.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values, attempt };

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (url) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(10000),
      });
      if (response.ok) return { status: "sent", attempt };
      console.error("Contact form delivery failed with status", response.status);
    } catch (error) {
      console.error("Contact form delivery failed", error);
    }
  } else {
    console.warn("Contact form: CONTACT_WEBHOOK_URL is not set, so messages are not delivered.");
  }

  return { status: "failed", values, attempt };
}
