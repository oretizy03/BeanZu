import { FormEvent, useEffect, useState } from 'react';

interface ProjectNote {
  id: string;
  text: string;
  done: boolean;
}

const STORAGE_KEY = 'starter-workspace-notes-v1';

const INITIAL_NOTES: ProjectNote[] = [
  {
    id: 'note-1',
    text: 'Define the main layout and visual direction for your application',
    done: false,
  },
  {
    id: 'note-2',
    text: 'List the core user flows, pages, or interactive features you want to add',
    done: false,
  },
];

function loadNotes(): ProjectNote[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_NOTES;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_NOTES;
    return parsed.filter(
      (item): item is ProjectNote =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as ProjectNote).id === 'string' &&
        typeof (item as ProjectNote).text === 'string' &&
        typeof (item as ProjectNote).done === 'boolean'
    );
  } catch {
    return INITIAL_NOTES;
  }
}

export default function App() {
  const [notes, setNotes] = useState<ProjectNote[]>(loadNotes);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota or private browsing errors.
    }
  }, [notes]);

  const completedCount = notes.filter((note) => note.done).length;

  function handleAddNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        text: trimmed,
        done: false,
      },
    ]);
    setDraft('');
  }

  function handleToggleNote(id: string) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, done: !note.done } : note
      )
    );
  }

  function handleRemoveNote(id: string) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  function handleClearCompleted() {
    setNotes((prev) => prev.filter((note) => !note.done));
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111827] flex flex-col">
      <header className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0"
          >
            Starter Workspace
          </a>

          <nav
            aria-label="Primary"
            className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#4B5563]"
          >
            <a
              href="#overview"
              className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#checklist"
              className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0"
            >
              Checklist
            </a>
          </nav>

          <a
            href="#checklist"
            className="rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            Plan Build
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-5xl flex-1 px-6 py-14 sm:py-20">
        <section id="overview" className="max-w-2xl">
          <p className="text-sm font-medium text-[#4B5563]">
            Web Application Foundation
          </p>
          <h1 className="mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#111827] [text-wrap:balance]">
            Your project workspace is configured and ready.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
            Use this clean starting point to sketch requirements, track milestones,
            and expand into your full application whenever you are ready.
          </p>
        </section>

        <section
          id="checklist"
          aria-labelledby="checklist-heading"
          className="mt-14 rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E5E7EB] pb-5">
            <div>
              <h2
                id="checklist-heading"
                className="text-xl font-semibold tracking-tight text-[#111827]"
              >
                Project Checklist
              </h2>
              <p className="mt-1 text-sm text-[#6B7280] tabular-nums">
                {completedCount} of {notes.length} completed
              </p>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleClearCompleted}
                className="text-sm font-medium text-[#1E40AF] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Clear completed
              </button>
            )}
          </div>

          <form onSubmit={handleAddNote} className="mt-6 flex flex-col sm:flex-row gap-3">
            <label htmlFor="new-note-input" className="sr-only">
              Add a task or requirement
            </label>
            <input
              id="new-note-input"
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Add a feature, page, or next step..."
              className="flex-1 rounded-lg border border-[#D1D5DB] bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1F2937] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
            >
              Add Item
            </button>
          </form>

          {notes.length === 0 ? (
            <p className="mt-8 text-sm text-[#6B7280]">
              No items yet. Add a note above to outline what you want to build.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-[#F3F4F6]">
              {notes.map((note) => (
                <li
                  key={note.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <label className="flex flex-1 items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={note.done}
                      onChange={() => handleToggleNote(note.id)}
                      className="h-4 w-4 rounded border-[#D1D5DB] text-[#1E40AF] focus:ring-[#1E40AF]"
                    />
                    <span
                      className={`text-sm leading-relaxed ${
                        note.done
                          ? 'line-through text-[#9CA3AF]'
                          : 'text-[#1F2937]'
                      }`}
                    >
                      {note.text}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => handleRemoveNote(note.id)}
                    aria-label={`Remove "${note.text}"`}
                    className="rounded-md px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5 text-xs text-[#6B7280]">
          <span>Starter Workspace</span>
          <span>React · TypeScript · Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
