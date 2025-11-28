import React, { useMemo, useState } from "react";

const sampleStudents = [
  { id: 1, name: "Kalyan", roll: "CS2025101", class: "BSc CS" },
  { id: 2, name: "Kiran", roll: "CS2025102", class: "BSc CS" },
  { id: 3, name: "Rishith", roll: "CS2025103", class: "BSc CS" },
  { id: 4, name: "Santhosh", roll: "CS2025104", class: "BSc CS" },
  { id: 5, name: "Trinadh", roll: "CS2025105", class: "BSc CS" },
];

function highlightMatch(text = "", query = "") {
  if (!query) return text;
  const q = query.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&").toLowerCase();
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q);
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <>
      {before}
      <span className="bg-yellow-200 px-1 rounded">{match}</span>
      {after}
    </>
  );
}

export default function StudentSearch({ students = sampleStudents, onSelect } = {}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = (query || "").trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!normalizedQuery) return students;
    return students.filter((s) => {
      const name = (s.name || "").toLowerCase();
      const roll = (s.roll || "").toLowerCase();
      return name.includes(normalizedQuery) || roll.includes(normalizedQuery);
    });
  }, [students, normalizedQuery]);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <label htmlFor="student-search" className="block text-sm font-medium text-gray-700 mb-2">
        Search students by name or roll
      </label>
      <div className="relative">
        <input
          id="student-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type name or roll (e.g. 'Ananya' or 'CS2025101')"
          className="w-full border rounded-lg p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          aria-label="Search students by name or roll"
        />
        <div className="absolute right-3 top-3 text-sm text-gray-500">
          {filtered.length}/{students.length}
        </div>
      </div>
      <div className="mt-4 bg-white border rounded-lg shadow-sm">
        {filtered.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No students match "{query}"</div>
        ) : (
          <ul role="list" className="divide-y">
            {filtered.map((s) => (
              <li
                key={s.id}
                className="p-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
                onClick={() => onSelect && onSelect(s)}
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" ? onSelect && onSelect(s) : null)}
              >
                <div>
                  <div className="font-medium text-gray-900">{highlightMatch(s.name, query)}</div>
                  <div className="text-sm text-gray-500">Roll: {highlightMatch(s.roll, query)} • {s.class}</div>
                </div>
                <div className="text-sm text-gray-400">&gt;</div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-3 text-xs text-gray-500">
        Tip: search is case-insensitive and matches any substring of the name or roll number.
      </div>
    </div>
  );
}