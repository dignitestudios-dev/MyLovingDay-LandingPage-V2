"use client";

import { useActionState, useEffect, useRef } from "react";
import { pentagonPath, ring } from "@/components/pentagon";
import { email } from "@/lib/company";
import { sendMessage } from "./actions";
import { topics } from "./topics";

function Field({ name, label, error, as: Control = "input", ...props }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Control
        id={name}
        name={name}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
      />
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function PaperPlane() {
  return (
    <svg className="plane" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 11.5L22 3l-6.5 18-4-7.5zM11.5 13.5L22 3" />
    </svg>
  );
}

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, null);
  const form = useRef(null);
  const result = useRef(null);
  const { status, errors = {}, values = {}, attempt = 0 } = state ?? {};

  // After each attempt, take the visitor to what happened. Smooth scrolling comes from CSS,
  // which already switches it off for people who prefer reduced motion.
  useEffect(() => {
    const target =
      status === "invalid" ? form.current?.querySelector('[aria-invalid="true"]') : status ? result.current : null;
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center" });
  }, [status, attempt]);

  if (status === "sent") {
    return (
      <div ref={result} className="form-card form-done" role="status" tabIndex={-1}>
        <div className="done-mark" aria-hidden="true">
          <PaperPlane />
          <svg viewBox="-70 -70 140 140">
            {ring(58).map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" style={{ "--i": i, "--sx": `${-x}px`, "--sy": `${-y}px` }} />
            ))}
            <path className="done-shape" d={pentagonPath(34)} />
            <path className="done-tick" d="M-13 2l9 9 18-19" pathLength="1" />
          </svg>
        </div>
        <h2>Thank you, your message is sent</h2>
        <p>We’ll reply to the email address you gave.</p>
        <a className="submit" href="/contact">
          Send another message
        </a>
      </div>
    );
  }

  const mailto = `mailto:${email}?subject=${encodeURIComponent(values.topic ?? "")}&body=${encodeURIComponent(
    `${values.message ?? ""}\n\n${values.name ?? ""}`,
  )}`;

  return (
    // The key re-applies the typed values after React resets the form on submit.
    <form
      key={attempt}
      ref={form}
      className="form-card"
      data-sending={pending || undefined}
      action={action}
      aria-labelledby="form-title"
    >
      <h2 id="form-title">Send us a message</h2>
      <p className="form-note">All fields are required.</p>

      <div className="field-row">
        <Field name="name" label="Your name" error={errors.name} autoComplete="name" maxLength={100} defaultValue={values.name} />
        <Field
          name="email"
          label="Email"
          type="email"
          error={errors.email}
          autoComplete="email"
          maxLength={200}
          defaultValue={values.email}
        />
      </div>

      <fieldset aria-describedby={errors.topic ? "topic-error" : undefined}>
        <legend>What is this about?</legend>
        <div className="chips">
          {topics.map((topic, i) => (
            <label key={topic}>
              <input
                type="radio"
                name="topic"
                value={topic}
                required
                defaultChecked={values.topic ? values.topic === topic : i === 0}
              />
              <span>{topic}</span>
            </label>
          ))}
        </div>
        {errors.topic && (
          <p className="field-error" id="topic-error">
            {errors.topic}
          </p>
        )}
      </fieldset>

      <Field
        as="textarea"
        name="message"
        label="Message"
        error={errors.message}
        rows={6}
        minLength={10}
        maxLength={4000}
        defaultValue={values.message}
      />

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" && (
        <p ref={result} className="form-alert" role="alert" tabIndex={-1}>
          Your message was not sent from this page. <a href={mailto}>Send it by email instead</a>, or write to {email}.
        </p>
      )}

      <button className="submit" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
        <PaperPlane />
      </button>
    </form>
  );
}
