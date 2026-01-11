import { useState, useEffect, useCallback } from "react";
import useTranslationStore from "@/stores/LanguageStore";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  loading?: boolean;
  className?: string;
};

const SearchIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 22L20 20"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ClearIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18 6L6 18M6 6L18 18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LoadingSpinner = () => (
  <svg
    className="w-5 h-5 animate-spin"
    viewBox="0 0 24 24"
    fill="none"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

export function SearchInput({
  value,
  onChange,
  placeholder,
  debounceMs = 300,
  loading = false,
  className = "",
}: SearchInputProps) {
  const { getTranslation } = useTranslationStore();
  const [localValue, setLocalValue] = useState(value);

  // Sync local value with prop value
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounced onChange
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [localValue, debounceMs, onChange, value]);

  const handleClear = useCallback(() => {
    setLocalValue("");
    onChange("");
  }, [onChange]);

  return (
    <div
      className={`
        flex-1 max-w-md
        h-12
        bg-gray-100/80 dark:bg-white/5
        rounded-xl
        px-4 gap-3
        flex items-center
        border border-gray-200/50 dark:border-gray-700/50
        focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20
        transition-all duration-300
        ${className}
      `}
    >
      <span className="text-gray-400 flex-shrink-0">
        {loading ? <LoadingSpinner /> : <SearchIcon />}
      </span>
      <input
        type="text"
        className="
          flex-1 bg-transparent
          text-sm text-gray-700 dark:text-gray-200
          placeholder:text-gray-400
          font-medium
          outline-none
          min-w-0
        "
        placeholder={placeholder || getTranslation("search") || "Search..."}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="
            flex-shrink-0
            w-6 h-6 rounded-full
            flex items-center justify-center
            text-gray-400 hover:text-gray-600 dark:hover:text-gray-200
            hover:bg-gray-200 dark:hover:bg-white/10
            transition-all duration-200
          "
        >
          <ClearIcon />
        </button>
      )}
    </div>
  );
}

export default SearchInput;

