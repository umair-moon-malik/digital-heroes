'use client';

import { useState, useRef } from 'react';

/**
 * Skill tag input — type and press Enter/comma to add, click ✕ to remove.
 * @param {{
 *   tags: string[],
 *   onChange: (tags: string[]) => void,
 *   label?: string,
 *   placeholder?: string,
 *   maxTags?: number,
 *   maxTagLength?: number,
 *   error?: string,
 * }} props
 */
export default function TagInput({
  tags,
  onChange,
  label = 'Skills',
  placeholder = 'Type a skill and press Enter',
  maxTags = 20,
  maxTagLength = 50,
  error,
}) {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  function addTag(value) {
    const trimmed = value.trim().slice(0, maxTagLength);
    if (!trimmed) return;
    if (tags.length >= maxTags) return;
    if (tags.includes(trimmed)) return; // no duplicates
    onChange([...tags, trimmed]);
    setInput('');
  }

  function removeTag(index) {
    onChange(tags.filter((_, i) => i !== index));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    }
    if (e.key === 'Backspace' && !input && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-[var(--color-fg-muted)] tracking-wide">
          {label}
          <span className="ml-2 text-xs text-[var(--color-fg-subtle)] font-normal">
            ({tags.length}/{maxTags})
          </span>
        </label>
      )}
      <div
        className={`
          flex flex-wrap gap-2 min-h-[3rem] w-full rounded-[var(--radius-md)] px-3 py-2.5
          bg-[var(--color-surface-2)] border cursor-text
          transition-all duration-200
          focus-within:ring-2 focus-within:ring-[var(--color-accent)] focus-within:border-transparent
          ${error ? 'border-[var(--color-error)]' : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)]'}
        `}
        onClick={() => inputRef.current?.focus()}
      >
        {tags.map((tag, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full
              bg-[var(--color-accent-muted)] text-[var(--color-accent)] border border-[var(--color-accent)]/20"
          >
            {tag}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); removeTag(i); }}
              className="text-[var(--color-accent)]/60 hover:text-[var(--color-accent)] transition-colors leading-none"
              aria-label={`Remove ${tag}`}
            >
              ✕
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => addTag(input)}
          placeholder={tags.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[140px] bg-transparent text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)] focus:outline-none"
          disabled={tags.length >= maxTags}
        />
      </div>
      {error && <p className="text-xs text-[var(--color-error)] mt-0.5">{error}</p>}
      {!error && (
        <p className="text-xs text-[var(--color-fg-subtle)]">
          Press <kbd className="px-1 py-0.5 bg-[var(--color-surface)] rounded text-[10px]">Enter</kbd> or <kbd className="px-1 py-0.5 bg-[var(--color-surface)] rounded text-[10px]">,</kbd> to add a skill
        </p>
      )}
    </div>
  );
}
