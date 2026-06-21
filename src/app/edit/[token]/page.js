'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import TagInput from '@/components/ui/TagInput';

const EMPTY_PROJECT = { title: '', description: '', link: '' };

export default function EditPage({ params }) {
  const router = useRouter();
  const { token } = use(params);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!token) return;
    fetch(`/api/portfolio/edit/${token}`)
      .then(async (res) => {
        if (res.status === 404) { setNotFound(true); return; }
        const data = await res.json();
        setForm({
          name: data.name || '',
          title: data.title || '',
          bio: data.bio || '',
          skills: data.skills || [],
          projects: data.projects?.length ? data.projects : [{ ...EMPTY_PROJECT }],
          links: {
            github: data.links?.github || '',
            twitter: data.links?.twitter || '',
            linkedin: data.links?.linkedin || '',
            website: data.links?.website || '',
            email: data.links?.email || '',
          },
          theme: data.theme || 'minimal',
        });
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [token]);

  function setField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => { const next = { ...e }; delete next[field]; return next; });
  }

  function setLinkField(key, value) {
    setForm((f) => ({ ...f, links: { ...f.links, [key]: value } }));
  }

  function setProject(index, key, value) {
    setForm((f) => ({
      ...f,
      projects: f.projects.map((p, i) => i === index ? { ...p, [key]: value } : p),
    }));
  }

  function addProject() {
    if (form.projects.length >= 10) return;
    setForm((f) => ({ ...f, projects: [...f.projects, { ...EMPTY_PROJECT }] }));
  }

  function removeProject(index) {
    setForm((f) => ({ ...f, projects: f.projects.filter((_, i) => i !== index) }));
  }

  async function handleSave() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (!form.bio.trim()) errs.bio = 'Bio is required.';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      const res = await fetch(`/api/portfolio/edit/${token}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors({ submit: data.error || 'Failed to save. Please try again.' });
        return;
      }
      router.push(`/edit/${token}/success?slug=${data.slug}`);
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 rounded-full border-2 border-[var(--color-accent)] border-t-transparent animate-spin" />
          <p className="text-sm text-[var(--color-fg-muted)]">Loading your portfolio…</p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] px-6">
        <div className="text-center max-w-sm">
          <div className="text-4xl mb-4">🔒</div>
          <h1 className="text-xl font-bold text-[var(--color-fg)] mb-3">
            Invalid or expired link
          </h1>
          <p className="text-sm text-[var(--color-fg-muted)] mb-6 leading-relaxed">
            This edit link is invalid or no longer works. Edit links are permanent, so if you&apos;re seeing this, the URL may have been changed.
          </p>
          <Button href="/" variant="outline">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <nav className="border-b border-[var(--color-border)] px-6 py-4 sticky top-0 z-10 bg-[var(--color-bg)]/90 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-fg)]">Edit Portfolio</span>
          <Button
            href={`/${form?.name ? form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') : ''}`}
            variant="ghost"
            size="sm"
          >
            View live ↗
          </Button>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-12 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-10"
        >
          {/* About */}
          <section className="space-y-5">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)]">
              About
            </h2>
            <Input
              id="edit-name"
              label="Full Name"
              required
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              maxLength={100}
              error={errors.name}
            />
            <Input
              id="edit-title"
              label="Title / Tagline"
              required
              value={form.title}
              onChange={(e) => setField('title', e.target.value)}
              maxLength={120}
              error={errors.title}
            />
            <Textarea
              id="edit-bio"
              label="Bio"
              required
              value={form.bio}
              onChange={(e) => setField('bio', e.target.value)}
              maxLength={500}
              rows={4}
              error={errors.bio}
            />
          </section>

          <div className="h-px bg-[var(--color-border)]" />

          {/* Skills */}
          <section className="space-y-5">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)]">
              Skills
            </h2>
            <TagInput
              tags={form.skills}
              onChange={(skills) => setField('skills', skills)}
              maxTags={20}
              maxTagLength={50}
            />
          </section>

          <div className="h-px bg-[var(--color-border)]" />

          {/* Projects */}
          <section className="space-y-5">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)]">
              Projects
            </h2>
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
                    id={`edit-project-title-${i}`}
                    label="Title"
                    value={project.title}
                    onChange={(e) => setProject(i, 'title', e.target.value)}
                    maxLength={100}
                  />
                  <Textarea
                    id={`edit-project-desc-${i}`}
                    label="Description"
                    value={project.description}
                    onChange={(e) => setProject(i, 'description', e.target.value)}
                    maxLength={300}
                    rows={3}
                  />
                  <Input
                    id={`edit-project-link-${i}`}
                    label="Link"
                    type="url"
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
                + Add project
              </button>
            )}
          </section>

          <div className="h-px bg-[var(--color-border)]" />

          {/* Social Links */}
          <section className="space-y-5">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)]">
              Links
            </h2>
            <Input id="edit-github" label="GitHub" type="url" value={form.links.github} onChange={(e) => setLinkField('github', e.target.value)} />
            <Input id="edit-twitter" label="X / Twitter" type="url" value={form.links.twitter} onChange={(e) => setLinkField('twitter', e.target.value)} />
            <Input id="edit-linkedin" label="LinkedIn" type="url" value={form.links.linkedin} onChange={(e) => setLinkField('linkedin', e.target.value)} />
            <Input id="edit-website" label="Website" type="url" value={form.links.website} onChange={(e) => setLinkField('website', e.target.value)} />
            <Input id="edit-email" label="Email" type="email" value={form.links.email} onChange={(e) => setLinkField('email', e.target.value)} />
          </section>

          <div className="h-px bg-[var(--color-border)]" />

          {/* Theme */}
          <section className="space-y-5">
            <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-accent)]">
              Theme
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {['minimal', 'bold'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setField('theme', t)}
                  className={`p-4 rounded-[var(--radius-lg)] border text-left capitalize font-medium text-sm transition-all duration-200
                    ${form.theme === t
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-fg-muted)] hover:border-[var(--color-border-hover)]'
                    }`}
                >
                  {t === 'minimal' ? '▬ Minimal' : '▌ Bold'}
                </button>
              ))}
            </div>
          </section>

          {/* Submit */}
          {errors.submit && (
            <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-error)]/10 border border-[var(--color-error)]/30">
              <p className="text-sm text-[var(--color-error)]">{errors.submit}</p>
            </div>
          )}

          <Button
            variant="accent"
            size="lg"
            onClick={handleSave}
            disabled={saving}
            className="w-full"
          >
            {saving ? 'Saving…' : 'Save Changes'}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
