"use client";

import { useState, useRef, useEffect, useMemo } from "react";

interface SearchableSelectProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  onCreate: (value: string) => void;
  placeholder?: string;
  label?: string;
}

const SearchableSelect = ({
  options,
  value,
  onChange,
  onCreate,
  placeholder = "Select an option...",
}: SearchableSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setSearch(value);
    }
  }, [value, isOpen]);

  const filteredOptions = useMemo(() => {
    return options.filter((option) =>
      option.toLowerCase().includes(search.toLowerCase())
    );
  }, [options, search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    onChange(option);
    setSearch(option);
    setIsOpen(false);
  };

  const handleCreate = () => {
    if (search.trim()) {
      onCreate(search.trim());
      setIsOpen(false);
    }
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div className="relative flex items-center">
        <input
          type="text"
          className="w-full bg-glass-bg border border-border-color rounded-[10px] px-4 py-[0.8rem] pr-10 text-text-primary text-[0.95rem] transition-all duration-300 outline-none focus:border-accent-amber focus:bg-white-5 focus:shadow-amber-focus"
          placeholder={placeholder}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        <svg
          className={`absolute right-4 pointer-events-none text-text-secondary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute top-[calc(100%+0.5rem)] left-0 w-full max-h-[250px] overflow-y-auto bg-solid-card border border-white-15 rounded-xl z-[2000] shadow-dropdown p-2 animate-slide-in [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-thumb]:bg-border-color [&::-webkit-scrollbar-thumb]:rounded-[10px]">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <div
                key={option}
                className={`flex justify-between items-center px-4 py-3 rounded-lg cursor-pointer text-text-primary text-sm transition-all duration-200 hover:bg-white-5 hover:text-accent-amber ${
                  value === option ? "bg-amber-10 text-accent-amber" : ""
                }`}
                onClick={() => handleSelect(option)}
              >
                {option}
                {value === option && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-text-secondary text-sm">
              No matches found for &quot;{search}&quot;
            </div>
          )}

          {search && !options.some((opt) => opt.toLowerCase() === search.toLowerCase()) && (
            <div
              className="mt-1 flex items-center gap-2 px-4 py-3 rounded-lg cursor-pointer bg-amber-05 text-accent-amber text-sm font-semibold border border-dashed border-amber-30 transition-all duration-200 hover:bg-amber-10 hover:border-accent-amber"
              onClick={handleCreate}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Create new role: &quot;{search}&quot;
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchableSelect;
