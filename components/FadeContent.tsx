'use client';

import * as React from 'react';
import { useEffect, useRef, useState } from 'react';

interface FadeContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Kept for API compatibility; blur-in is intentionally no longer applied. */
  blur?: boolean;
  /** Duration in ms (values <= 10 are treated as seconds). Defaults to the site's 600ms reveal. */
  duration?: number;
  /** Delay in ms (values <= 10 are treated as seconds), capped at 150ms: one beat after its heading, never longer. */
  delay?: number;
  /** Fraction of the element that must be visible before revealing. */
  threshold?: number;
}

const toMs = (v: number) => (v > 10 ? v : v * 1000);

/**
 * Section reveal (lib/motion.ts language): starts readable at 40% opacity, 14px low, and settles in
 * 600ms once it scrolls into view. Never invisible at rest. Triggered by IntersectionObserver.
 * IntersectionObserver (unlike precomputed scroll offsets) stays correct when
 * code-split sections above it load late and shift the layout.
 */
const FadeContent: React.FC<FadeContentProps> = ({
  children,
  blur: _blur,
  duration = 600,
  delay = 0,
  threshold = 0.1,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const wait = Math.min(toMs(delay), 150);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -80px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={{
        opacity: visible ? 1 : 0.4,
        transform: visible ? 'none' : 'translateY(14px)',
        transition: `opacity ${toMs(duration)}ms cubic-bezier(0.22, 1, 0.36, 1) ${wait}ms, transform ${toMs(duration)}ms cubic-bezier(0.22, 1, 0.36, 1) ${wait}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default FadeContent;
