/**
 * "Built for Digital Heroes" attribution button.
 * Required on the landing page footer and every /[slug] portfolio page.
 * DO NOT remove or alter without explicit instruction from the project owner.
 */
export default function BuiltForDigitalHeroes({ size = 'default' }) {
  const isSmall = size === 'small';

  return (
    <a
      href="https://digitalheroesco.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center gap-2 font-medium rounded-full transition-all duration-200
        border border-[var(--color-border-hover)] text-[var(--color-fg-muted)]
        hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]
        hover:shadow-[0_0_16px_var(--color-accent-glow)]
        ${isSmall ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm'}
      `}
    >
      <span
        className={`
          inline-flex items-center justify-center rounded-full bg-[var(--color-accent-muted)]
          ${isSmall ? 'w-4 h-4 text-[10px]' : 'w-5 h-5 text-xs'}
        `}
      >
        ⚡
      </span>
      Built for Digital Heroes
    </a>
  );
}
