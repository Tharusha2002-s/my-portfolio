"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "@/components/ui/Icons";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, SECTIONS } from "@/lib/site";
import { setAccent, toggleTheme } from "@/utils/theme";

interface Command {
  group: "Go to" | "Actions" | "Appearance";
  title: string;
  hint?: string;
  run: () => void | Promise<void>;
}

const openInNewTab = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

function Palette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [notice, setNotice] = useState("");

  // showModal() traps focus, handles Escape and returns focus to the opener.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const commands: Command[] = [
    ...SECTIONS.map(({ id, label }): Command => ({ group: "Go to", title: label, run: () => router.push(`/#${id}`) })),
    { group: "Go to", title: "Résumé", hint: "Education, skills and PDF download", run: () => router.push("/resume") },
    { group: "Go to", title: "Blog", hint: "Engineering notes", run: () => router.push("/blog") },
    { group: "Go to", title: "Admin dashboard", hint: "Sign-in required", run: () => router.push("/admin") },
    {
      group: "Actions",
      title: "Copy email address",
      hint: EMAIL,
      run: async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          setNotice("Email address copied");
        } catch {
          setNotice("Copying is blocked by your browser");
        }
        await new Promise((resolve) => setTimeout(resolve, 900));
      },
    },
    { group: "Actions", title: "Open GitHub profile", run: () => void openInNewTab(GITHUB_URL) },
    { group: "Actions", title: "Open LinkedIn profile", run: () => void openInNewTab(LINKEDIN_URL) },
    { group: "Appearance", title: "Switch dark or light theme", run: toggleTheme },
    { group: "Appearance", title: "Amber accent", hint: "Default", run: () => setAccent("amber") },
    { group: "Appearance", title: "Cyan accent", run: () => setAccent("cyan") },
    { group: "Appearance", title: "Emerald accent", run: () => setAccent("emerald") },
    { group: "Appearance", title: "Violet accent", run: () => setAccent("violet") },
  ];

  const needle = query.trim().toLowerCase();
  const results = commands.filter(({ title, hint, group }) =>
    `${title} ${hint ?? ""} ${group}`.toLowerCase().includes(needle)
  );

  const runCommand = async (command: Command) => {
    await command.run();
    onClose();
  };

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (results.length === 0) return;
    if (event.key === "ArrowDown") setSelected((selected + 1) % results.length);
    else if (event.key === "ArrowUp") setSelected((selected - 1 + results.length) % results.length);
    else if (event.key === "Enter") void runCommand(results[selected]);
    else return;
    event.preventDefault();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      aria-label="Search the site"
      className="palette mx-auto mt-[12vh] w-[min(38rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line-strong bg-surface text-body shadow-panel backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-line px-5">
        <SearchIcon className="size-5 shrink-0 text-muted" />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-activedescendant={results[selected] ? `palette-${selected}` : undefined}
          aria-label="Search sections and actions"
          placeholder="Search sections and actions"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
        />
      </div>

      <p role="status" className={notice ? "bg-ok-soft px-5 py-2 text-[0.9375rem] text-ink" : "sr-only"}>
        {notice}
      </p>

      <div ref={listRef} id="palette-results" role="listbox" aria-label="Results" className="max-h-[min(24rem,55vh)] overflow-y-auto p-2">
        {results.length === 0 && <p className="px-3 py-8 text-center">Nothing matches “{query}”.</p>}
        {results.map((command, index) => (
          <div key={command.title}>
            {command.group !== results[index - 1]?.group && (
              <p aria-hidden="true" className="px-3 pb-1 pt-3 text-sm text-muted">{command.group}</p>
            )}
            <div
              id={`palette-${index}`}
              role="option"
              aria-selected={index === selected}
              onClick={() => void runCommand(command)}
              onMouseMove={() => setSelected(index)}
              className={`flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-lg px-3 ${
                index === selected ? "bg-raised text-ink" : ""
              }`}
            >
              <span className="shrink-0 font-medium">{command.title}</span>
              {command.hint && <span className="truncate text-sm text-muted">{command.hint}</span>}
            </div>
          </div>
        ))}
      </div>
    </dialog>
  );
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  return open ? <Palette onClose={() => setOpen(false)} /> : null;
}
