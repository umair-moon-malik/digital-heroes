'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import TagInput from '@/components/ui/TagInput';

const STEPS = ['About', 'Skills', 'Projects', 'Links', 'Theme'];

const EMPTY_PROJECT = { title: '', description: '', link: '' };

const initialForm = {
  name: '',
  title: '',
  bio: '',
  skills: [],
  projects: [{ ...EMPTY_PROJECT }],
  links: { github: '', twitter: '', linkedin: '', website: '', email: '' },
  theme: 'minimal',
};

function SlugPreview({ name }) {
  const [status, setStatus] = useState(null); // null | 'checking' | 'available' | 'taken' | 'reserved'

  const checkSlug = useCallback(
    debounce(async (slug) => {
      if (!slug || slug.length < 2) { setStatus(null); return; }
      setStatus('checking');
      try {
        const res = await fetch(`/api/check-slug?slug=${encodeURIComponent(slug)}`);
        const data = await res.json();
        if (data.reason === 'reserved') setStatus('reserved');
        else setStatus(data.available ? 'available' : 'taken');
      } catch {
        setStatus(null);
      }
    }, 500),
    []
  );

  const slugPreview = name
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim().replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 60);

  // Trigger check whenever slugPreview changes
  useState(() => { checkSlug(slugPreview); }, [slugPreview]);

  if (!slugPreview) return null;

  const statusColors = {
    checking: 'text-[var(--color-fg-subtle)]',
    available: 'text-[var(--color-success)]',
    taken: 'text-[var(--color-error)]',
    reserved: 'text-[var(--color-error)]',
  };

  const statusText = {
    checking: 'checking…',
    available: '✓ available',
    taken: '✗ taken — we\'ll add a suffix',
    reserved: '✗ reserved — we\'ll add a suffix',
  };

  return (
    <div className="flex items-center gap-2 text-xs mt-1">
      <span className="text-[var(--color-fg-subtle)]">
        Your URL: <span className="font-mono text-[var(--color-fg-muted)]">/{slugPreview}</span>
      </span>
      {status && (
        <span className={statusColors[status]}>{statusText[status]}</span>
      )}
    </div>
  );
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function SuccessModal({ slug, editToken, siteUrl, onClose }) {
  const portfolioUrl = `${siteUrl}/${slug}`;
  const editUrl = `${siteUrl}/edit/${editToken}`;
  const [copied, setCopied] = useState(false);

  async function copyEditLink() {
    try {
      await navigator.clipboard.writeText(editUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-md rounded-[var(--radius-xl)] bg-[var(--color-surface)] border border-[var(--color-border-hover)] p-8 shadow-2xl"
      >
        {/* Success badge */}
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[var(--color-accent-muted)] border border-[var(--color-accent)]/20 mx-auto mb-6">
          <span className="text-2xl">🎉</span>
        </div>

        <h2 className="text-xl font-bold text-center text-[var(--color-fg)] mb-2">
          Your portfolio is live!
        </h2>
        <p className="text-sm text-center text-[var(--color-fg-muted)] mb-8">
          It&apos;s published and ready to share.
        </p>

        {/* Portfolio URL */}
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-fg-subtle)] mb-2">
            Portfolio URL
          </p>
          <a
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full px-4 py-3 rounded-[var(--radius-md)] bg-[var(--color-surface-2)] border border-[var(--color-border)]
              text-sm text-[var(--color-accent)] font-mono truncate hover:border-[var(--color-accent)] transition-colors"
          >
            {portfolioUrl}
          </a>
        </div>

        {/* Edit URL — shown once */}
        <div className="mb-8 p-4 rounded-[var(--radius-md)] bg-[var(--color-error)]/8 border border-[var(--color-error)]/20">
          <div className="flex items-start gap-2 mb-3">
            <span className="text-[var(--color-error)] mt-0.5 shrink-0">⚠️</span>
            <p className="text-xs text-[var(--color-error)]/80 leading-relaxed">
              <strong>Save this edit link now.</strong> It&apos;s the only way to edit your portfolio later — it won&apos;t be shown again.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs text-[var(--color-fg-muted)] font-mono bg-[var(--color-bg)] px-3 py-2 rounded-[var(--radius-sm)] truncate">
              {editUrl}
            </code>
            <button
              onClick={copyEditLink}
              className="shrink-0 px-3 py-2 text-xs font-medium rounded-[var(--radius-sm)]
                bg-[var(--color-surface-2)] border border-[var(--color-border-hover)]
                text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]
                transition-all duration-200"
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            size="md"
            className="flex-1"
          >
            View Portfolio →
          </Button>
          <Button variant="outline" size="md" onClick={onClose} className="flex-1">
            Close
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CreatePage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { slug, editToken }

  const siteUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  function setField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => { const next = { ...e }; delete next[field]; return next; });
  }

  function setLinkField(key, value) {
    setForm((f) => ({ ...f, links: { ...f.links, [key]: value } }));
  }

  function setProject(index, key, value) {
    setForm((f) => {
      const projects = f.projects.map((p, i) =>
        i === index ? { ...p, [key]: value } : p
      );
      return { ...f, projects };
    });
  }

  function addProject() {
    if (form.projects.length >= 10) return;
    setForm((f) => ({ ...f, projects: [...f.projects, { ...EMPTY_PROJECT }] }));
  }

  function removeProject(index) {
    setForm((f) => ({ ...f, projects: f.projects.filter((_, i) => i !== index) }));
  }

  function validateStep() {
    const errs = {};
    if (step === 0) {
      if (!form.name.trim()) errs.name = 'Name is required.';
      if (!form.title.trim()) errs.title = 'Title is required.';
      if (!form.bio.trim()) errs.bio = 'Bio is required.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function nextStep() {
    if (validateStep()) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors({ submit: data.error || 'Something went wrong. Please try again.' });
        return;
      }
      setResult(data);
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 48 : -48, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -48 : 48, opacity: 0 }),
  };

  return (
    <>
      <AnimatePresence>
        {result && (
          <SuccessModal
            slug={result.slug}
            editToken={result.editToken}
            siteUrl={siteUrl}
            onClose={() => setResult(null)}
          />
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-[var(--color-bg)]">
        {/* Top nav */}
        <nav className="border-b border-[var(--color-border)] px-6 py-4">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <Link
              href="/"
              className="text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
            >
              ← Back
            </Link>
            <span className="text-sm font-semibold text-[var(--color-fg)]">
              Create Portfolio
            </span>
            <span className="text-xs text-[var(--color-fg-subtle)]">
              {step + 1} / {STEPS.length}
            </span>
          </div>
        </nav>

        {/* Progress bar */}
        <div className="h-0.5 bg-[var(--color-border)]">
          <motion.div
            className="h-full bg-[var(--color-accent)]"
            animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </div>

        {/* Steps navigation */}
        <div className="border-b border-[var(--color-border)] py-4">
          <div className="max-w-2xl mx-auto px-6">
            <div className="flex items-center gap-1">
              {STEPS.map((label, i) => (
                <div key={i} className="flex items-center gap-1">
                  <button
                    onClick={() => i < step && setStep(i)}
                    disabled={i > step}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-md)] text-xs font-medium transition-all duration-200 ${
                      i === step
                        ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                        : i < step
                        ? 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] cursor-pointer'
                        : 'text-[var(--color-fg-subtle)] cursor-not-allowed'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold
                        ${i < step ? 'bg-[var(--color-accent)] text-white' : i === step ? 'bg-[var(--color-accent)] text-white' : 'bg-[var(--color-surface-2)] text-[var(--color-fg-subtle)]'}`}
                    >
                      {i < step ? '✓' : i + 1}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                  {i < STEPS.length - 1 && (
                    <div className={`w-4 h-px ${i < step ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border)]'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form content */}
        <div className="flex-1 flex items-start justify-center py-12 px-6">
          <form
            className="w-full max-w-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (step < STEPS.length - 1) {
                nextStep();
              } else {
                handleSubmit();
              }
            }}
          >
            <AnimatePresence mode="wait" custom={1}>
              <motion.div
                key={step}
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: 'easeInOut' }}
              >
                {/* Step 0: About */}
                {step === 0 && (
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-2xl font-bold text-[var(--color-fg)] mb-1">
                        Tell us about yourself
                      </h1>
                      <p className="text-sm text-[var(--color-fg-muted)]">
                        This is the core of your portfolio.
                      </p>
                    </div>
                    <Input
                      id="name"
                      label="Full Name"
                      required
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => setField('name', e.target.value)}
                      maxLength={100}
                      error={errors.name}
                    />
                    <SlugPreview name={form.name} />
                    <Input
                      id="title"
                      label="Title / Tagline"
                      required
                      placeholder="Full-Stack Engineer · Open to opportunities"
                      value={form.title}
                      onChange={(e) => setField('title', e.target.value)}
                      maxLength={120}
                      error={errors.title}
                    />
                    <Textarea
                      id="bio"
                      label="Bio"
                      required
                      placeholder="A short paragraph about who you are, what you build, and what you care about."
                      value={form.bio}
                      onChange={(e) => setField('bio', e.target.value)}
                      maxLength={500}
                      rows={4}
                      error={errors.bio}
                    />
                  </div>
                )}

                {/* Step 1: Skills */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-[var(--color-fg)] mb-1">
                        What are your skills?
                      </h2>
                      <p className="text-sm text-[var(--color-fg-muted)]">
                        Add up to 20 skills or technologies.
                      </p>
                    </div>
                    <TagInput
                      tags={form.skills}
                      onChange={(skills) => setField('skills', skills)}
                      label="Skills"
                      placeholder="e.g. React, TypeScript, Node.js…"
                      maxTags={20}
                      maxTagLength={50}
                    />
                  </div>
                )}

                {/* Step 2: Projects */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-[var(--color-fg)] mb-1">
                        Your projects
                      </h2>
                      <p className="text-sm text-[var(--color-fg-muted)]">
                        Add up to 10 projects. At least a title is required.
                      </p>
                    </div>
                    <div className="space-y-4">
                      {form.projects.map((project, i) => (
                        <div
                          key={i}
                          className="p-5 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-[var(--color-fg-subtle)] uppercase tracking-wider">
                              Project {i + 1}
                            </span>
                            {form.projects.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeProject(i)}
                                className="text-xs text-[var(--color-fg-subtle)] hover:text-[var(--color-error)] transition-colors"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                          <Input
                            id={`project-title-${i}`}
                            label="Project Title"
                            placeholder="My Awesome Project"
                            value={project.title}
                            onChange={(e) => setProject(i, 'title', e.target.value)}
                            maxLength={100}
                          />
                          <Textarea
                            id={`project-desc-${i}`}
                            label="Description"
                            placeholder="What does it do? What did you build?"
                            value={project.description}
                            onChange={(e) => setProject(i, 'description', e.target.value)}
                            maxLength={300}
                            rows={3}
                          />
                          <Input
                            id={`project-link-${i}`}
                            label="Link (optional)"
                            type="url"
                            placeholder="https://github.com/you/project"
                            value={project.link}
                            onChange={(e) => setProject(i, 'link', e.target.value)}
                            hint="Must start with https://"
                          />
                        </div>
                      ))}
                    </div>
                    {form.projects.length < 10 && (
                      <button
                        type="button"
                        onClick={addProject}
                        className="w-full py-3 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-hover)]
                          text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:border-[var(--color-accent)]
                          transition-all duration-200"
                      >
                        + Add another project
                      </button>
                    )}
                  </div>
                )}

                {/* Step 3: Links */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-[var(--color-fg)] mb-1">
                        Social & contact links
                      </h2>
                      <p className="text-sm text-[var(--color-fg-muted)]">
                        All optional. Links must start with https://
                      </p>
                    </div>
                    <Input
                      id="github"
                      label="GitHub"
                      type="url"
                      placeholder="https://github.com/yourusername"
                      value={form.links.github}
                      onChange={(e) => setLinkField('github', e.target.value)}
                    />
                    <Input
                      id="twitter"
                      label="X / Twitter"
                      type="url"
                      placeholder="https://x.com/yourusername"
                      value={form.links.twitter}
                      onChange={(e) => setLinkField('twitter', e.target.value)}
                    />
                    <Input
                      id="linkedin"
                      label="LinkedIn"
                      type="url"
                      placeholder="https://linkedin.com/in/yourusername"
                      value={form.links.linkedin}
                      onChange={(e) => setLinkField('linkedin', e.target.value)}
                    />
                    <Input
                      id="website"
                      label="Website"
                      type="url"
                      placeholder="https://yoursite.com"
                      value={form.links.website}
                      onChange={(e) => setLinkField('website', e.target.value)}
                    />
                    <Input
                      id="email"
                      label="Contact Email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.links.email}
                      onChange={(e) => setLinkField('email', e.target.value)}
                    />
                  </div>
                )}

                {/* Step 4: Theme */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-[var(--color-fg)] mb-1">
                        Choose your style
                      </h2>
                      <p className="text-sm text-[var(--color-fg-muted)]">
                        Both themes are dark-mode and mobile-friendly.
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        {
                          id: 'minimal',
                          name: 'Minimal',
                          desc: 'Clean, single-column. Let your content speak.',
                          preview: '▬▬▬▬▬▬▬\n▬▬▬▬\n▬▬▬▬▬▬▬▬▬▬',
                        },
                        {
                          id: 'bold',
                          name: 'Bold',
                          desc: 'Statement hero, accent colors, two-column projects.',
                          preview: '▌▬▬▬▬▬▬▬▬\n▌▬▬▬▬\n▌▬▬▬▬▬▬▬▬▬▬',
                        },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setField('theme', t.id)}
                          className={`
                            text-left p-6 rounded-[var(--radius-lg)] border transition-all duration-200
                            ${form.theme === t.id
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent-muted)] shadow-[0_0_24px_var(--color-accent-glow)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-hover)]'
                            }
                          `}
                        >
                          <div className="font-mono text-xs text-[var(--color-fg-subtle)] mb-4 leading-loose whitespace-pre">
                            {t.preview}
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-[var(--color-fg)]">{t.name}</p>
                              <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">{t.desc}</p>
                            </div>
                            {form.theme === t.id && (
                              <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-xs font-bold shrink-0">
                                ✓
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>

                    {errors.submit && (
                      <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-error)]/10 border border-[var(--color-error)]/30">
                        <p className="text-sm text-[var(--color-error)]">{errors.submit}</p>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-8 border-t border-[var(--color-border)]">
              <Button
                variant="ghost"
                size="md"
                onClick={prevStep}
                disabled={step === 0}
              >
                ← Back
              </Button>

              {step < STEPS.length - 1 ? (
                <Button variant="accent" size="md" type="submit">
                  Continue →
                </Button>
              ) : (
                <Button
                  variant="accent"
                  size="lg"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? 'Creating…' : '🚀 Create Portfolio'}
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
