import Link from 'next/link';
import { Suspense } from 'react';
import LandingAnimations from './LandingAnimations';
import BuiltForDigitalHeroes from '@/components/BuiltForDigitalHeroes';

export const metadata = {
  title: 'PortfolioMaker — Build Your Portfolio in Minutes',
  description:
    'Create a stunning dark-mode portfolio page in minutes — no account or design skills needed. Get a shareable link instantly.',
};

const steps = [
  {
    number: '01',
    title: 'Fill the form',
    desc: 'Add your name, bio, skills, and projects. Takes about 3 minutes.',
  },
  {
    number: '02',
    title: 'Pick your style',
    desc: 'Choose between Minimal or Bold — both dark-mode, both premium.',
  },
  {
    number: '03',
    title: 'Share your link',
    desc: 'Get a public URL instantly. No signup, no friction.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)]">
      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <nav className="border-b border-[var(--color-border)] px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-sm font-bold tracking-tight text-[var(--color-fg)]">
            Portfolio<span className="text-[var(--color-accent)]">Maker</span>
          </span>
          <Link
            href="/create"
            className="px-4 py-2 text-sm font-medium rounded-[var(--radius-md)]
              bg-[var(--color-accent)] text-white transition-all duration-200
              hover:bg-[var(--color-accent-hover)] shadow-[0_0_16px_var(--color-accent-glow)]"
          >
            Create Portfolio →
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative flex-1 flex items-center overflow-hidden">
        {/* Background glow blobs */}
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5 pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-5xl mx-auto px-6 py-24 sm:py-32 w-full">
          <Suspense fallback={<HeroFallback />}>
            <LandingAnimations steps={steps} />
          </Suspense>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-[var(--color-border)] py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Attribution — MANDATORY, DO NOT REMOVE */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-[var(--color-fg-muted)]">
            <BuiltForDigitalHeroes />
            <span className="hidden sm:inline text-[var(--color-border-hover)]">·</span>
            <span>
              Made by{' '}
              <strong className="text-[var(--color-fg)]">Umair Malik</strong>
              {' '}·{' '}
              <a
                href="mailto:umairmalik0@proton.me"
                className="text-[var(--color-accent)] hover:underline"
              >
                umairmalik0@proton.me
              </a>
            </span>
          </div>

          <p className="text-xs text-[var(--color-fg-subtle)]">
            No login. No design skills. Just your story.
          </p>
        </div>
      </footer>
    </div>
  );
}

function HeroFallback() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="h-4 w-32 rounded-full bg-[var(--color-surface)] animate-pulse" />
      <div className="h-16 w-full max-w-xl rounded-xl bg-[var(--color-surface)] animate-pulse" />
      <div className="h-6 w-96 rounded-full bg-[var(--color-surface)] animate-pulse" />
    </div>
  );
}
