'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.4, 0.25, 1] },
  }),
};

export default function LandingAnimations({ steps }) {
  return (
    <>
      {/* ── Hero text ─────────────────────────────────────────────────── */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="max-w-3xl mb-24"
      >
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase
            bg-[var(--color-accent-muted)] text-[var(--color-accent)] border border-[var(--color-accent)]/20 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
          Free · No account needed
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.0] mb-6"
        >
          Your portfolio,
          <br />
          <span className="text-[var(--color-accent)]">live in minutes.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-lg sm:text-xl text-[var(--color-fg-muted)] leading-relaxed max-w-xl mb-10"
        >
          Fill a form. Pick a theme. Get a shareable link — no signup, no design
          skills, no hosting to manage. Just your story on a beautiful dark-mode page.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/create"
              id="cta-create"
              className="inline-flex items-center gap-2 px-7 py-4 text-base font-semibold rounded-[var(--radius-lg)]
                bg-[var(--color-accent)] text-white transition-all duration-200
                hover:bg-[var(--color-accent-hover)]
                shadow-[0_0_32px_var(--color-accent-glow)]
                hover:shadow-[0_0_48px_var(--color-accent-glow)]"
            >
              Create your portfolio
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-7 py-4 text-base font-medium rounded-[var(--radius-lg)]
                border border-[var(--color-border-hover)] text-[var(--color-fg-muted)]
                hover:text-[var(--color-fg)] hover:border-[var(--color-accent)]
                transition-all duration-200"
            >
              See how it works
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section id="how-it-works">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)] mb-8"
          >
            How it works
          </motion.p>

          <div className="grid gap-5 sm:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                custom={i}
                variants={fadeUp}
                className="group p-6 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]
                  hover:border-[var(--color-border-hover)] transition-all duration-300"
              >
                <div
                  className="text-3xl font-black mb-4 bg-clip-text"
                  style={{
                    backgroundImage: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-fg-subtle) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {step.number}
                </div>
                <h3 className="font-semibold text-[var(--color-fg)] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
