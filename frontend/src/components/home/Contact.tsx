"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import CopyEmail from "@/components/ui/CopyEmail";
import { HandshakeIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import { EMAIL, LINKEDIN_URL } from "@/lib/site";
import { submitContactMessage } from "@/utils/api";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [feedback, setFeedback] = useState("");

  const onChange = ({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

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

  const field = (name: keyof typeof EMPTY) => ({ id: name, name, value: form[name], onChange, className: "field" });

  return (
    <section id="contact" className="panel section rounded-b-none! pb-16!">
      <div className="shell">
        <div className="reveal flex flex-col items-center text-center">
          <span className="grid size-28 place-items-center rounded-full bg-canvas text-ink sm:size-32">
            <HandshakeIcon className="size-14" />
          </span>
          <h2 className="title title-hero mt-8 max-w-[11em]">Tell me about your next project</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            Have an open software engineering role, a collaboration inquiry, or a question? Send a
            message or reach out directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary"><MailIcon className="size-5" /> Email me</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-light"><LinkedInIcon className="size-[1.125rem]" /> LinkedIn</a>
            <CopyEmail label="Copy email" />
          </div>
        </div>

        <form onSubmit={onSubmit} className="mx-auto mt-16 max-w-3xl space-y-6 rounded-[clamp(1.75rem,4vw,3rem)] bg-canvas p-6 sm:p-10">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold text-ink" htmlFor="name">Your name</label>
              <input {...field("name")} type="text" autoComplete="name" required maxLength={100} />
            </div>
            <div>
              <label className="mb-2 block font-semibold text-ink" htmlFor="email">Email address</label>
              <input {...field("email")} type="email" autoComplete="email" required maxLength={254} />
            </div>
          </div>
          <div>
            <label className="mb-2 block font-semibold text-ink" htmlFor="subject">Subject (optional)</label>
            <input {...field("subject")} type="text" maxLength={150} />
          </div>
          <div>
            <label className="mb-2 block font-semibold text-ink" htmlFor="message">Message</label>
            <textarea {...field("message")} rows={4} required minLength={10} maxLength={5000} />
          </div>
          {/* Honeypot: hidden from people, tempting to bots. */}
          <div className="hidden" aria-hidden="true">
            <label className="mb-2 block font-semibold text-ink" htmlFor="website">Website</label>
            <input {...field("website")} type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {feedback && (
            <p role={status === "failed" ? "alert" : "status"} className={`rounded-xl px-4 py-3 ${status === "failed" ? "bg-danger-soft text-danger" : "bg-ok-soft text-ok"}`}>
              {feedback}
            </p>
          )}
          <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
