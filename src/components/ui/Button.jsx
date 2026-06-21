'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const MotionLink = motion.create(Link);

/**
 * @param {{
 *   children: React.ReactNode,
 *   variant?: 'accent' | 'outline' | 'ghost',
 *   size?: 'sm' | 'md' | 'lg',
 *   className?: string,
 *   disabled?: boolean,
 *   type?: 'button' | 'submit' | 'reset',
 *   onClick?: () => void,
 *   href?: string,
 *   target?: string,
 *   rel?: string,
 * }} props
 */
export default function Button({
  children,
  variant = 'accent',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  href,
  target,
  rel,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius-md)] transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  const variants = {
    accent:
      'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] shadow-[0_0_20px_var(--color-accent-glow)] hover:shadow-[0_0_28px_var(--color-accent-glow)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none',
    outline:
      'border border-[var(--color-border-hover)] text-[var(--color-fg)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] bg-transparent disabled:opacity-40 disabled:cursor-not-allowed',
    ghost:
      'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-[var(--color-surface)] bg-transparent disabled:opacity-40 disabled:cursor-not-allowed',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const motionProps = {
    whileTap: disabled ? {} : { scale: 0.97 },
    whileHover: disabled ? {} : { scale: 1.02 },
    transition: { type: 'spring', stiffness: 400, damping: 25 },
  };

  if (href) {
    if (href.startsWith('http') || href.startsWith('mailto:')) {
      return (
        <motion.a
          href={href}
          target={target}
          rel={rel}
          className={classes}
          {...motionProps}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <MotionLink
        href={href}
        target={target}
        rel={rel}
        className={classes}
        {...motionProps}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
