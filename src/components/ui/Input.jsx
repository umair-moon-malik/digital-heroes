'use client';

/**
 * @param {{
 *   id: string,
 *   label: string,
 *   error?: string,
 *   hint?: string,
 *   className?: string,
 *   type?: string,
 *   placeholder?: string,
 *   value?: string,
 *   onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void,
 *   required?: boolean,
 *   maxLength?: number,
 *   disabled?: boolean,
 *   autoComplete?: string,
 *   suffix?: React.ReactNode,
 * }} props
 */
export function Input({
  id,
  label,
  error,
  hint,
  className = '',
  type = 'text',
  ...inputProps
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="text-sm font-medium text-[var(--color-fg-muted)] tracking-wide"
      >
        {label}
        {inputProps.required && (
          <span className="ml-1 text-[var(--color-accent)]">*</span>
        )}
      </label>
      <input
        id={id}
        type={type}
        className={`
          w-full rounded-[var(--radius-md)] px-4 py-3 text-sm
          bg-[var(--color-surface-2)] border
          text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)]
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error
            ? 'border-[var(--color-error)] ring-1 ring-[var(--color-error)]'
            : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
          }
        `}
        {...inputProps}
      />
      {error && <p className="text-xs text-[var(--color-error)] mt-0.5">{error}</p>}
      {hint && !error && <p className="text-xs text-[var(--color-fg-subtle)] mt-0.5">{hint}</p>}
    </div>
  );
}

/**
 * @param {{
 *   id: string,
 *   label: string,
 *   error?: string,
 *   hint?: string,
 *   className?: string,
 *   placeholder?: string,
 *   value?: string,
 *   onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void,
 *   required?: boolean,
 *   maxLength?: number,
 *   rows?: number,
 *   disabled?: boolean,
 * }} props
 */
export function Textarea({ id, label, error, hint, className = '', rows = 4, ...textareaProps }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="text-sm font-medium text-[var(--color-fg-muted)] tracking-wide"
        >
          {label}
          {textareaProps.required && (
            <span className="ml-1 text-[var(--color-accent)]">*</span>
          )}
        </label>
        {textareaProps.maxLength && textareaProps.value !== undefined && (
          <span className="text-xs text-[var(--color-fg-subtle)]">
            {textareaProps.value.length}/{textareaProps.maxLength}
          </span>
        )}
      </div>
      <textarea
        id={id}
        rows={rows}
        className={`
          w-full rounded-[var(--radius-md)] px-4 py-3 text-sm resize-none
          bg-[var(--color-surface-2)] border
          text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)]
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error
            ? 'border-[var(--color-error)] ring-1 ring-[var(--color-error)]'
            : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
          }
        `}
        {...textareaProps}
      />
      {error && <p className="text-xs text-[var(--color-error)] mt-0.5">{error}</p>}
      {hint && !error && <p className="text-xs text-[var(--color-fg-subtle)] mt-0.5">{hint}</p>}
    </div>
  );
}
