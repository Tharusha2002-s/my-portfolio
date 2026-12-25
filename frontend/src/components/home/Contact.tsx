"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import { submitContactMessage } from "@/utils/api";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [feedback, setFeedback] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy email");

  const onChange = ({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Copying is blocked by your browser");
    }
    setTimeout(() => setCopyLabel("Copy email"), 2000);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setFeedback("");
    try {
      await submitContactMessage(form);
      setForm(EMPTY);
      setStatus("sent");
      setFeedback("Message sent. I'll reply to the email address you gave.");
    } catch (error) {
      setStatus("failed");
      setFeedback(
        error instanceof TypeError || !(error instanceof Error)
          ? "Your message could not be sent. Check your connection and try again."
          : error.message
      );
    }
  };

  const field = (name: keyof typeof EMPTY) => ({ id: name, name, value: form[name], onChange, className: "field-line" });

  return (
    <section id="contact" className="section bg-black text-[#c9c9c9]">
      <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 className="title text-white!">Let&apos;s talk</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed">
            Have an open software engineering role, a collaboration inquiry, or a question? Send a
            message or reach out directly.
          </p>
          <p className="mt-8 text-white">
            <a href={`mailto:${EMAIL}`} className="link-line break-all text-lg sm:text-2xl sm:font-light">{EMAIL}</a>
          </p>
          <div className="mt-3 flex flex-wrap gap-x-7 text-white">
            <button type="button" onClick={copyEmail} className="link-plain"><span aria-live="polite">{copyLabel}</span></button>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-plain">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link-plain">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-7">
          <div className="grid gap-7 sm:grid-cols-2">
            <div>
              <label htmlFor="name">Your name</label>
              <input {...field("name")} type="text" autoComplete="name" required maxLength={100} />
            </div>
            <div>
              <label htmlFor="email">Email address</label>
              <input {...field("email")} type="email" autoComplete="email" required maxLength={254} />
            </div>
          </div>
          <div>
            <label htmlFor="subject">Subject (optional)</label>
            <input {...field("subject")} type="text" maxLength={150} />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea {...field("message")} rows={4} required minLength={10} maxLength={5000} />
          </div>
          {/* Honeypot: hidden from people, tempting to bots. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input {...field("website")} type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {feedback && (
            <p role={status === "failed" ? "alert" : "status"} className="border border-current px-4 py-3 text-white">
              {feedback}
            </p>
          )}
          <button type="submit" disabled={status === "sending"} className="min-h-13 bg-white px-9 font-medium text-black transition-colors hover:bg-[#d9d9d9] disabled:cursor-progress disabled:opacity-60 max-sm:w-full">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
