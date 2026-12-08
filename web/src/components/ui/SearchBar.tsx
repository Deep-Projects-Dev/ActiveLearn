import type { FormEvent } from "react";
import { Input } from "./Input";
import "./ui.css";

export interface SearchBarProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

export function SearchBar({
  value,
  defaultValue,
  onChange,
  onSearch,
  placeholder = "Search topics, lessons and ideas...",
  ariaLabel = "Search",
  className = "",
}: SearchBarProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSearch?.(String(form.get("query") ?? ""));
  };

  return (
    <form className={["al-search", className].filter(Boolean).join(" ")} role="search" onSubmit={submit}>
      <Input
        name="query"
        type="search"
        value={value}
        defaultValue={defaultValue}
        onChange={event => onChange?.(event.currentTarget.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        leadingAdornment={
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
        }
      />
      <button className="al-search__submit" type="submit" aria-label="Submit search">
        Search
      </button>
    </form>
  );
}
