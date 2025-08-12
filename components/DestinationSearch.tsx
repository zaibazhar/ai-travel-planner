"use client";
import { useState, useRef } from "react";
import axios from "axios";

export default function DestinationSearch({ onSelect }: { onSelect: (place: any) => void }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setHighlighted(-1);
    if (e.target.value.length < 2) {
      setSuggestions([]);
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get("/api/places", { params: { input: e.target.value } });
      setSuggestions(res.data.predictions || []);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestions.length) return;
    if (e.key === "ArrowDown") {
      setHighlighted((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      setHighlighted((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && highlighted >= 0) {
      const s = suggestions[highlighted];
      onSelect(s);
      setQuery(s.description);
      setSuggestions([]);
      setHighlighted(-1);
    } else if (e.key === "Escape") {
      setSuggestions([]);
      setHighlighted(-1);
    }
  };

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        className="w-full p-2 border rounded"
        placeholder="Search destination..."
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        autoComplete="off"
      />
      {loading && <div className="absolute right-2 top-2 text-xs">Loading...</div>}
      {suggestions.length > 0 && (
        <ul className="absolute z-10 bg-white dark:bg-gray-900 w-full border rounded mt-1 max-h-48 overflow-y-auto">
          {suggestions.map((s, i) => (
            <li
              key={s.place_id}
              className={`p-2 cursor-pointer ${i === highlighted ? "bg-blue-100 dark:bg-blue-900" : "hover:bg-blue-50 dark:hover:bg-blue-800"}`}
              onMouseEnter={() => setHighlighted(i)}
              onMouseDown={() => {
                onSelect(s);
                setQuery(s.description);
                setSuggestions([]);
                setHighlighted(-1);
              }}
            >
              {s.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
