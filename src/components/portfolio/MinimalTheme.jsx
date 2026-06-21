'use client';

import { motion } from 'framer-motion';
import BuiltForDigitalHeroes from '@/components/BuiltForDigitalHeroes';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] },
  }),
};

const socialIcons = {
  github: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  ),
  twitter: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  website: (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
};

/**
 * "Minimal" portfolio theme — clean single-column, generous whitespace,
 * large typographic hierarchy, muted accent details.
 */
export default function MinimalTheme({ portfolio }) {
  const { name, title, bio, skills, projects, links } = portfolio;

  const socialLinks = Object.entries(links || {}).filter(
    ([, url]) => url && url.startsWith('http')
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      {/* Header / Hero */}
      <header className="max-w-2xl mx-auto px-6 pt-24 pb-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)] mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-4"
          >
            {name}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-xl text-[var(--color-fg-muted)] font-medium mb-8"
          >
            {title}
          </motion.p>
          {bio && (
            <motion.p
              variants={fadeUp}
              className="text-base text-[var(--color-fg-muted)] leading-relaxed max-w-xl"
            >
              {bio}
            </motion.p>
          )}

          {/* Social links */}
          {socialLinks.length > 0 && (
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mt-8">
              {socialLinks.map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm rounded-[var(--radius-md)]
                    border border-[var(--color-border)] text-[var(--color-fg-muted)]
                    hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]
                    transition-all duration-200"
                >
                  {socialIcons[key] || null}
                  <span className="capitalize">{key}</span>
                </a>
              ))}
              {links?.email && (
                <a
                  href={`mailto:${links.email}`}
                  className="flex items-center gap-2 px-4 py-2 text-sm rounded-[var(--radius-md)]
                    border border-[var(--color-border)] text-[var(--color-fg-muted)]
                    hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]
                    transition-all duration-200"
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  Email
                </a>
              )}
            </motion.div>
          )}
        </motion.div>
      </header>

      <div className="max-w-2xl mx-auto px-6 space-y-20 pb-24">
        {/* Divider */}
        <div className="h-px bg-[var(--color-border)]" />

        {/* Skills */}
        {skills?.length > 0 && (
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
          >
            <motion.h2
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)] mb-6"
            >
              Skills
            </motion.h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  className="px-4 py-2 text-sm rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-fg-muted)]"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.section>
        )}

        {/* Projects */}
        {projects?.length > 0 && (
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.h2
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)] mb-8"
            >
              Projects
            </motion.h2>
            <div className="space-y-6">
              {projects.map((project, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  className="group p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)]
                    bg-[var(--color-surface)] hover:border-[var(--color-border-hover)]
                    transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors">
                      {project.title}
                    </h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-[var(--color-fg-subtle)] hover:text-[var(--color-accent)] transition-colors"
                        aria-label={`Visit ${project.title}`}
                      >
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                      </a>
                    )}
                  </div>
                  {project.description && (
                    <p className="mt-2 text-sm text-[var(--color-fg-muted)] leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] py-8">
        <div className="max-w-2xl mx-auto px-6 flex justify-center">
          <BuiltForDigitalHeroes size="small" />
        </div>
      </footer>
    </div>
  );
}
