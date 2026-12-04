import React from "react";

interface BaseFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

export function FieldWrapper({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  children,
}: BaseFieldProps & { children: React.ReactNode }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-sm font-semibold text-navy">
        {label}
        {required && (
          <span className="text-[#B91C1C] ms-1" aria-label="الزامی">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={hintId} className="text-xs text-[#4F6374]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-[#991B1B]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputBaseClass =
  "w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white border text-ink placeholder:text-[#6B7E90] text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue disabled:bg-surface-subtle disabled:cursor-not-allowed";

export function TextInput({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  ...props
}: BaseFieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <FieldWrapper id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${inputBaseClass} ${error ? "border-[#DC2626] bg-[#FEF2F2]/40" : "border-line-strong"}`}
        {...props}
      />
    </FieldWrapper>
  );
}

export function SelectInput({
  id,
  label,
  hint,
  error,
  required,
  options,
  placeholder,
  className = "",
  ...props
}: BaseFieldProps &
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: { value: string; label: string }[];
    placeholder?: string;
  }) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <FieldWrapper id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <select
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${inputBaseClass} ${error ? "border-[#DC2626]" : "border-line-strong"}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

export function TextareaInput({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  ...props
}: BaseFieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <FieldWrapper id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${inputBaseClass} min-h-[116px] ${error ? "border-[#DC2626]" : "border-line-strong"}`}
        {...props}
      />
    </FieldWrapper>
  );
}

export function CheckboxField({
  id,
  label,
  error,
  checked,
  onChange,
  required,
}: {
  id: string;
  label: string;
  error?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="flex items-start gap-3 min-h-[44px] py-1.5 cursor-pointer select-none">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 w-5 h-5 rounded border-line-strong text-brand-blue focus:ring-brand-blue shrink-0"
        />
        <span className="text-sm text-ink leading-relaxed">{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-[#991B1B] ps-8">
          {error}
        </p>
      )}
    </div>
  );
}

export function RadioGroupField({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  options: { value: string; label: string; description?: string }[];
  value: string;
  onChange: (val: string) => void;
  error?: string;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold text-navy mb-1">{legend}</legend>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {options.map((opt) => {
          const checked = value === opt.value;
          return (
            <label
              key={opt.value}
              className={`flex items-start gap-3 min-h-[48px] p-3 rounded-xl border cursor-pointer transition-colors ${
                checked
                  ? "border-brand-blue bg-brand-blue-soft/60"
                  : "border-line-strong bg-white hover:bg-surface-bg"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange(opt.value)}
                className="mt-1 w-4 h-4 text-brand-blue focus:ring-brand-blue shrink-0"
              />
              <span>
                <span className="block text-sm font-semibold text-navy">{opt.label}</span>
                {opt.description && <span className="block text-xs text-[#4F6374] mt-0.5">{opt.description}</span>}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="text-xs font-medium text-[#991B1B]">
          {error}
        </p>
      )}
    </fieldset>
  );
}
