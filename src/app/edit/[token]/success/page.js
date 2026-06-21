'use client';

import { Suspense, use } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

function SuccessContent({ token }) {
  const searchParams = useSearchParams();
  const slug = searchParams.get('slug');

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        className="text-center max-w-sm w-full"
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6
            bg-[var(--color-accent-muted)] border border-[var(--color-accent)]/20 text-[var(--color-accent)]"
        >
          ✓
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-fg)] mb-3">
          Changes saved!
        </h1>
        <p className="text-sm text-[var(--color-fg-muted)] mb-8 leading-relaxed">
          Your portfolio has been updated and is live immediately.
        </p>
        <div className="flex flex-col gap-3">
          {slug && (
            <Button href={`/${slug}`} variant="accent" size="lg" className="w-full">
              View Portfolio →
            </Button>
          )}
          <Button href={`/edit/${token}`} variant="outline" size="md" className="w-full">
            Edit Again
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

function SuccessPageInner({ params }) {
  const { token } = use(params);

  return <SuccessContent token={token} />;
}

export default function EditSuccessPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
          <div className="w-8 h-8 rounded-full border-2 border-[var(--color-accent)] border-t-transparent animate-spin" />
        </div>
      }
    >
      <SuccessPageInner params={params} />
    </Suspense>
  );
}
