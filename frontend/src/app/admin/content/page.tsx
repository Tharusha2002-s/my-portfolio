"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { withDefaults, type ContentKey, type SiteContent } from "@/lib/content";
import { fetchSavedContent, saveContent } from "@/utils/api";

type Field = { key: ContentKey; label: string; type?: "email" | "url"; rows?: number; hint?: string };

const GROUPS: { title: string; note?: string; fields: Field[] }[] = [
  {
    title: "Contact links",
    note: "Used everywhere on the site: header, menu, contact section, footer and resume.",
    fields: [
      { key: "email", label: "Email address", type: "email" },
      { key: "linkedin", label: "LinkedIn link", type: "url" },
      { key: "github", label: "GitHub link", type: "url" },
    ],
  },
  {
    title: "Top of the home page",
    fields: [
      { key: "heroTitle", label: "Headline" },
      { key: "heroText", label: "Short description", rows: 2 },
      { key: "heroButton", label: "Button text", hint: "The button opens your LinkedIn link." },
    ],
  },
  {
    title: "Services",
    fields: [
      { key: "servicesTitle", label: "Section title" },
      { key: "service1Title", label: "Service 1: name" },
      { key: "service1Text", label: "Service 1: description", rows: 2 },
      { key: "service2Title", label: "Service 2: name" },
      { key: "service2Text", label: "Service 2: description", rows: 2 },
      { key: "service3Title", label: "Service 3: name" },
      { key: "service3Text", label: "Service 3: description", rows: 2 },
      { key: "service4Title", label: "Service 4: name" },
      { key: "service4Text", label: "Service 4: description", rows: 2 },
    ],
  },
  {
    title: "About me",
    fields: [
      { key: "aboutTitle", label: "Section title" },
      { key: "aboutText", label: "About text", rows: 8, hint: "Leave an empty line between paragraphs." },
      { key: "factEducation", label: "Education" },
      { key: "factFocus", label: "Focus" },
      { key: "factLocation", label: "Location" },
      { key: "factStatus", label: "Status" },
    ],
  },
  {
    title: "Other home page titles",
    fields: [
      { key: "projectsTitle", label: "Projects title" },
      { key: "skillsTitle", label: "Skills title" },
      { key: "contactTitle", label: "Contact title" },
      { key: "contactText", label: "Contact text", rows: 3 },
    ],
  },
  {
    title: "Resume page",
    note: "Projects and skills on the resume come from their own admin pages.",
    fields: [
      { key: "resumeHeadline", label: "Headline, after your name", rows: 2 },
      { key: "resumeLocation", label: "Location" },
      { key: "resumeSummary", label: "Summary", rows: 6 },
      { key: "resumeDegree", label: "Degree" },
      { key: "resumeSchool", label: "University and year" },
      { key: "resumeCoursework", label: "Relevant coursework", rows: 3 },
    ],
  },
  {
    title: "Google and link previews",
    fields: [{ key: "seoDescription", label: "Site description", rows: 3, hint: "About 150 characters works best." }],
  },
];

const inputClass =
  "w-full rounded-xl border border-line-strong bg-raised px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-surface focus:outline-none";

export default function AdminContentPage() {
  const [saved, setSaved] = useState<SiteContent | null>(null);
  const [values, setValues] = useState<SiteContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const show = (content: Partial<SiteContent>) => {
    const full = withDefaults(content);
    setSaved(full);
    setValues(full);
  };

  useEffect(() => {
    fetchSavedContent()
      .then(show)
      .catch(() => setStatus({ ok: false, text: "The site content could not be loaded. Reload the page to try again." }));
  }, []);

  const changed =
    saved && values ? (Object.keys(values) as ContentKey[]).filter((key) => values[key] !== saved[key]) : [];
  const hasChanges = changed.length > 0;

  // The browser asks before closing the tab with unsaved changes.
  useEffect(() => {
    if (!hasChanges) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasChanges]);

  const edit = (next: SiteContent | null) => {
    setValues(next);
    setStatus(null);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!values || !hasChanges || saving) return;
    setSaving(true);
    setStatus(null);
    try {
      show(await saveContent(Object.fromEntries(changed.map((key) => [key, values[key]]))));
      setStatus({ ok: true, text: "Saved. Reload the site to see the change." });
    } catch (error) {
      setStatus({ ok: false, text: error instanceof Error ? error.message : "The changes could not be saved." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div className="border-b border-line pb-6">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">Site Content</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Edit the links and texts on your public site. To bring back an original text, empty its box and save.
          Project descriptions and links are on the{" "}
          <Link href="/admin/projects" className="font-semibold text-ink underline">Projects</Link> page, and
          skills are on the{" "}
          <Link href="/admin/skills" className="font-semibold text-ink underline">Skills</Link> page.
        </p>
      </div>

      {!values && !status && <p className="text-sm text-muted">Loading site content…</p>}

      <form onSubmit={onSubmit} className="space-y-8">
        {values &&
          GROUPS.map(({ title, note, fields }) => (
            <section key={title} aria-label={title} className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-ink">{title}</h2>
              {note && <p className="mt-1 text-sm text-muted">{note}</p>}
              <div className="mt-5 space-y-5">
                {fields.map(({ key, label, type, rows, hint }) => {
                  const props = {
                    id: key,
                    value: values[key],
                    maxLength: 2000,
                    disabled: saving,
                    className: inputClass,
                    "aria-describedby": hint ? `${key}-hint` : undefined,
                    onChange: ({ target }: { target: { value: string } }) => edit({ ...values, [key]: target.value }),
                  };
                  return (
                    <div key={key}>
                      <label htmlFor={key} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label>
                      {rows ? <textarea rows={rows} {...props} /> : <input type={type ?? "text"} {...props} />}
                      {hint && <p id={`${key}-hint`} className="mt-1.5 text-sm text-muted">{hint}</p>}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

        <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4 shadow-lg">
          <p
            role={status && !status.ok ? "alert" : "status"}
            className={`text-sm font-medium ${!status ? "text-muted" : status.ok ? "text-ok" : "text-danger"}`}
          >
            {status?.text ?? (hasChanges ? `Unsaved changes: ${changed.length}` : "No unsaved changes")}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!hasChanges || saving}
              onClick={() => edit(saved)}
              className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink hover:bg-raised disabled:opacity-50"
            >
              Undo
            </button>
            <button
              type="submit"
              disabled={!hasChanges || saving}
              className="min-h-11 rounded-xl bg-ink px-5 text-sm font-bold text-white hover:bg-ink/85 disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
