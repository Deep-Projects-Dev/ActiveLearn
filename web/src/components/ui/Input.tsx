import { useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./ui.css";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  inputSize?: "sm" | "md" | "lg";
  leadingAdornment?: ReactNode;
  trailingAdornment?: ReactNode;
}

export function Input({
  label,
  hint,
  error,
  inputSize = "md",
  leadingAdornment,
  trailingAdornment,
  id,
  className = "",
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  return (
    <div className="al-field">
      {label && <label className="al-field__label" htmlFor={inputId}>{label}</label>}
      <div className={["al-input-wrap", `al-input-wrap--${inputSize}`, error && "has-error", className].filter(Boolean).join(" ")}>
        {leadingAdornment && <span className="al-input__adornment">{leadingAdornment}</span>}
        <input
          {...props}
          id={inputId}
          className="al-input"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? messageId : undefined}
        />
        {trailingAdornment && <span className="al-input__adornment">{trailingAdornment}</span>}
      </div>
      {(error || hint) && (
        <span id={messageId} className={error ? "al-field__message al-field__message--error" : "al-field__message"}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
