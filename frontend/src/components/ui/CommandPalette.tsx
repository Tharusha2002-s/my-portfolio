"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

interface CommandItem {
  id: string;
  category: "Navigation" | "Action";
  title: string;
  subtitle?: string;
  icon: string;
  shortcut?: string;
  action: () => void;
}

function CommandPaletteModal({ onClose }: { onClose: () => void }) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotification, setCopiedNotification] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopiedNotification("Email copied to clipboard!");
    setTimeout(() => {
      setCopiedNotification("");
      onClose();
    }, 1200);
  };

  const commands: CommandItem[] = [
    // Navigation
    {
      id: "nav-about",
      category: "Navigation",
      title: "About Me",
      subtitle: "Background, education, and terminal info",
      icon: "👤",
      action: () => {
        router.push("/#about");
        onClose();
      },
    },
    {
      id: "nav-projects",
      category: "Navigation",
      title: "Selected Projects",
      subtitle: "Explore portfolio works and case studies",
      icon: "💼",
      action: () => {
        router.push("/#projects");
        onClose();
      },
    },
    {
      id: "nav-skills",
      category: "Navigation",
      title: "Technologies & Skills",
      subtitle: "Frontend, Backend, Database, Cloud",
      icon: "⚡",
      action: () => {
        router.push("/#skills");
        onClose();
      },
    },
    {
      id: "nav-contact",
      category: "Navigation",
      title: "Contact Form",
      subtitle: "Send a message or inquiry",
      icon: "✉️",
      action: () => {
        router.push("/#contact");
        onClose();
      },
    },
    {
      id: "nav-resume",
      category: "Navigation",
      title: "Curriculum Vitae / Resume",
      subtitle: "Full education, experience, and print version",
      icon: "📄",
      action: () => {
        router.push("/resume");
        onClose();
      },
    },
    {
      id: "nav-blog",
      category: "Navigation",
      title: "Engineering Blog",
      subtitle: "Technical tutorials and engineering notes",
      icon: "📝",
      action: () => {
        router.push("/blog");
        onClose();
      },
    },
    {
      id: "nav-admin",
      category: "Navigation",
      title: "Admin Dashboard",
      subtitle: "Manage projects, inquiries, and site metrics",
      icon: "⚙️",
      action: () => {
        router.push("/admin");
        onClose();
      },
    },

    // Actions
    {
      id: "act-copy-email",
      category: "Action",
      title: "Copy Email Address",
      subtitle: EMAIL,
      icon: "📋",
      shortcut: "Copy",
      action: copyEmail,
    },
    {
      id: "act-github",
      category: "Action",
      title: "Open GitHub Profile",
      subtitle: "github.com/Tharusha2002-s",
      icon: "🐙",
      action: () => {
        window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "act-linkedin",
      category: "Action",
      title: "Open LinkedIn Profile",
      subtitle: "linkedin.com/in/tharusha-sangeeth",
      icon: "🔗",
      action: () => {
        window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter((c) => {
    const query = search.toLowerCase().trim();
    return (
      c.title.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query) ||
      (c.subtitle && c.subtitle.toLowerCase().includes(query))
    );
  });

  const handleKeyDownList = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === 0 ? filteredCommands.length - 1 : prev - 1
      );
    } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
      e.preventDefault();
      filteredCommands[selectedIndex].action();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28 backdrop-blur-md bg-black/30 transition-opacity"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden border border-[#dadada] bg-white transition-all"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDownList}
      >
        {/* Input Bar */}
        <div className="flex items-center gap-3 border-b border-[#dadada] px-4 py-3 sm:px-6">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-[#111111]"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>

          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            aria-label="Search commands"
            placeholder="Type a command or search sections, actions..."
            className="w-full bg-transparent font-sans text-sm text-[#111111] outline-none placeholder:text-[#666666]"
          />

          <kbd className="hidden sm:inline-block border border-gray-200 bg-gray-50 px-2 py-0.5 rounded text-[10px] text-gray-500">
            ESC
          </kbd>
        </div>

        {/* Status notification */}
        {copiedNotification && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2 text-xs text-emerald-800 text-center font-medium">
            ✓ {copiedNotification}
          </div>
        )}

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#666666]">
              No commands found for &quot;{search}&quot;
            </div>
          ) : (
            filteredCommands.map((command, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={command.id}
                  onClick={command.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex cursor-pointer items-center justify-between px-4 py-3 transition-colors ${
                    isSelected
                      ? "bg-gray-100 text-[#111111]"
                      : "text-[#3f3f3f] hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{command.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm font-medium ${
                            isSelected ? "text-[#111111] font-semibold" : "text-[#27272a]"
                          }`}
                        >
                          {command.title}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-[#666666]">
                          [{command.category}]
                        </span>
                      </div>
                      {command.subtitle && (
                        <p className="text-xs text-[#666666]">{command.subtitle}</p>
                      )}
                    </div>
                  </div>

                  {isSelected && (
                    <span className="text-xs text-[#111111] font-medium">↵ Open</span>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="flex flex-wrap items-center justify-between border-t border-[#dadada] bg-gray-50 px-4 py-2.5 text-[11px] text-[#666666]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="text-[#111111] font-medium">Command Bar</span>
        </div>
      </div>
    </div>
  );
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return <CommandPaletteModal onClose={() => setIsOpen(false)} />;
}
