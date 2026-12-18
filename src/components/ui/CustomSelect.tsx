'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder: string;
  icon?: React.ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  disabled?: boolean;
  className?: string;
  error?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  onChange,
  options,
  placeholder,
  icon,
  searchable = false,
  searchPlaceholder = 'Search...',
  disabled = false,
  className = '',
  error = false,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  const filteredOptions = searchable && query.trim()
    ? options.filter(
        (opt) =>
          opt.label.toLowerCase().includes(query.toLowerCase()) ||
          (opt.sublabel && opt.sublabel.toLowerCase().includes(query.toLowerCase()))
      )
    : options;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-left text-sm transition-[color,background-color,opacity,transform] duration-200 ${
          disabled
            ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
            : error
            ? 'bg-tvkRed-50/80 text-zinc-900 ring-2 ring-tvkRed-600/30'
            : open
            ? 'bg-white text-zinc-900 shadow-card shadow-card'
            : 'bg-zinc-50/90 hover:bg-white text-zinc-900 shadow-subtle'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {icon && (
            <span className={`shrink-0 ${selectedOption ? 'text-tvkRed-700' : 'text-zinc-400'}`}>
              {icon}
            </span>
          )}
          <span
            className={`truncate ${
              selectedOption ? 'text-zinc-900 font-medium' : 'text-zinc-400 font-normal'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
            open ? 'rotate-180 text-tvkRed-700' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full rounded-xl bg-white/95 backdrop-blur-none shadow-cardHover overflow-hidden animate-scaleUp">
          {searchable && (
            <div className="p-2.5 bg-zinc-50/80">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white text-sm text-zinc-800 placeholder:text-zinc-400 focus:outline-none shadow-subtle"
                  autoFocus
                />
              </div>
            </div>
          )}

          <div className="max-h-60 overflow-y-auto py-1.5">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-zinc-400 text-center">No options found</div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors ${
                      isSelected
                        ? 'bg-tvkRed-50 text-tvkRed-700 font-medium'
                        : 'text-zinc-700 hover:bg-tvkYellow-50/80 hover:text-tvkRed-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate">{opt.label}</div>
                      {opt.sublabel && (
                        <div className="text-xs text-zinc-400 truncate">{opt.sublabel}</div>
                      )}
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-tvkRed-700 shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
