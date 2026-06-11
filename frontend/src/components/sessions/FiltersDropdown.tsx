import { useState, useRef, useEffect } from "react";

type AdvancedFilters = {
  subject: string;
  date: string;
  startTime: string;
};

type Props = {
  filters: AdvancedFilters;
  onApply: (filters: AdvancedFilters) => void;
};

export default function FiltersDropdown({ filters, onApply }: Props) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<AdvancedFilters>(filters);
  const ref = useRef<HTMLDivElement>(null);

  // close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const hasActive = filters.subject || filters.date || filters.startTime;

  function handleApply() {
    onApply(draft);
    setOpen(false);
  }

  function handleClear() {
    const empty = { subject: "", date: "", startTime: "" };
    setDraft(empty);
    onApply(empty);
    setOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => {
          if (!open) setDraft(filters);
          setOpen((o) => !o);
        }}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
          hasActive
            ? "border-ss-purple text-ss-purple bg-purple-50"
            : "border-gray-300 text-gray-600 hover:border-ss-purple hover:text-ss-purple"
        }`}
      >
        <img src="/filter.svg" className="w-4 h-4" alt="" />
        Filters
        {hasActive && (
          <span className="bg-ss-purple text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            {
              [filters.subject, filters.date, filters.startTime].filter(Boolean)
                .length
            }
          </span>
        )}
      </button>

      {open && (
        <div className="absolute left-0 md:left-auto md:right-0 top-full mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg p-4 z-50 flex flex-col gap-4">
          <p className="text-sm font-semibold text-gray-800">Filters</p>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500">Subject</label>
            <input
              type="text"
              placeholder="e.g. Computer Science"
              value={draft.subject}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  subject: e.target.value,
                }))
              }
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-ss-purple"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500">Date</label>
            <input
              type="date"
              value={draft.date}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  date: e.target.value,
                }))
              }
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-ss-purple"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500">Starts at or after</label>
            <input
              type="time"
              value={draft.startTime}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  startTime: e.target.value,
                }))
              }
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-ss-purple"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              onClick={handleClear}
              className="flex-1 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-600 hover:bg-gray-50"
            >
              Clear
            </button>
            <button
              onClick={handleApply}
              className="flex-1 py-1.5 rounded-lg bg-ss-purple text-white text-sm hover:bg-purple-600"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
