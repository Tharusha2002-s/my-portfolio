"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import { submitContactMessage } from "@/utils/api";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };
type Field = keyof typeof EMPTY;
type Errors = Partial<Record<Field, string>>;

function validate(form: typeof EMPTY): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter an email address, like jane@example.com.";
  }
  if (form.message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [failure, setFailure] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy email address");
  const formRef = useRef<HTMLFormElement>(null);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Copying is blocked by your browser");
    }
    setTimeout(() => setCopyLabel("Copy email address"), 2000);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;

    const found = validate(form);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await submitContactMessage(form);
      setForm(EMPTY);
      setStatus("sent");
    } catch (error) {
      const isNetworkError = error instanceof TypeError;
      setFailure(
        isNetworkError || !(error instanceof Error)
          ? "Your message could not be sent. Check your connection and try again."
          : error.message
      );
      setStatus("failed");
    }
  };

  const describe = (field: Field) => ({
    id: field,
    name: field,
    value: form[field],
    onChange,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className: "field",
  });
  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`${field}-error`} className="mt-1.5 text-[0.9375rem] text-danger">
        {errors[field]}
      </p>
    );
  const labelClass = "mb-1.5 block text-[0.9375rem] font-medium text-ink";

  return (
    <section id="contact" className="section border-t border-line">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Tell me about your next project</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            Have an open software engineering role, a collaboration inquiry, or a question? Send a
            message or reach out directly.
          </p>
          <p className="mt-8">
            <a href={`mailto:${EMAIL}`} className="text-link inline-flex min-h-11 items-center break-all text-lg font-medium sm:text-xl">
              {EMAIL}
            </a>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={copyEmail} className="btn btn-quiet">
              <span aria-live="polite">{copyLabel}</span>
            </button>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="icon-btn"><GitHubIcon /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="icon-btn"><LinkedInIcon /></a>
          </div>
        </div>

        <div className="panel p-6 sm:p-8">
          <div role="status">
            {status === "sent" && (
              <div className="enter py-6">
                <h3 className="text-2xl font-semibold tracking-tight">Message sent</h3>
                <p className="mt-2 leading-relaxed">Thank you for reaching out. I&apos;ll reply to the email address you gave.</p>
                <button type="button" onClick={() => setStatus("idle")} className="btn btn-quiet mt-6">
                  Send another message
                </button>
              </div>
            )}
          </div>

          {status !== "sent" && (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>Your name</label>
                  <input {...describe("name")} type="text" autoComplete="name" required maxLength={100} />
                  {errorText("name")}
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>Email address</label>
                  <input {...describe("email")} type="email" autoComplete="email" required maxLength={254} />
                  {errorText("email")}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className={labelClass}>
                  Subject <span className="font-normal text-muted">(optional)</span>
                </label>
                <input {...describe("subject")} type="text" maxLength={150} />
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea {...describe("message")} rows={5} required maxLength={5000} className="field resize-y" />
                {errorText("message")}
              </div>
              {/* Honeypot: hidden from people, tempting to bots. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input {...describe("website")} type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {status === "failed" && (
                <p role="alert" className="rounded-[0.625rem] border border-danger/40 bg-danger-soft px-4 py-3 text-ink">
                  {failure} You can also email me at{" "}
                  <a href={`mailto:${EMAIL}`} className="text-link break-all">{EMAIL}</a>.
                </p>
              )}

              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full">
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
