'use client';

import * as React from 'react';
import { useEffect, useRef, useState } from 'react';

interface FadeContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Kept for API compatibility; blur-in is intentionally no longer applied. */
  blur?: boolean;
  /** Duration in ms (values <= 10 are treated as seconds). */
  duration?: number;
  /** Delay in ms (values <= 10 are treated as seconds). */
  delay?: number;
  /** Fraction of the element that must be visible before revealing. */
  threshold?: number;
}

const toMs = (v: number) => (v > 10 ? v : v * 1000);

/**
 * Lightweight reveal: opacity + short rise, triggered by IntersectionObserver.
 * IntersectionObserver (unlike precomputed scroll offsets) stays correct when
 * code-split sections above it load late and shift the layout.
 */
const FadeContent: React.FC<FadeContentProps> = ({
  children,
  blur: _blur,
  duration = 700,
  delay = 0,
  threshold = 0.1,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(16px)',
        transition: `opacity ${toMs(duration)}ms cubic-bezier(0.22, 1, 0.36, 1) ${toMs(delay)}ms, transform ${toMs(duration)}ms cubic-bezier(0.22, 1, 0.36, 1) ${toMs(delay)}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default FadeContent;
