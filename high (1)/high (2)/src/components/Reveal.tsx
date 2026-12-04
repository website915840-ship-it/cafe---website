import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
  duration?: number;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  immediate = false,
  duration = 0.8,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(immediate || Boolean(prefersReducedMotion));

  useEffect(() => {
    if (immediate || prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, scale: 0.99 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y, scale: 0.99 }
      }
      transition={{ duration, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface TextSegment {
  text: string;
  className?: string;
  italic?: boolean;
}

interface SplitTextRevealProps {
  segments: TextSegment[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  immediate?: boolean;
  baseDelay?: number;
}

export function SplitTextReveal({
  segments,
  as = 'h2',
  className = '',
  immediate = false,
  baseDelay = 0,
}: SplitTextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(immediate || Boolean(prefersReducedMotion));

  useEffect(() => {
    if (immediate || prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, prefersReducedMotion]);

  const Tag = as;

  const wordsWithMeta: {
    word: string;
    className?: string;
    italic?: boolean;
  }[] = [];

  segments.forEach((seg) => {
    const tokens = seg.text.trim().split(/\s+/).filter(Boolean);
    tokens.forEach((word) => {
      wordsWithMeta.push({
        word,
        className: seg.className,
        italic: seg.italic,
      });
    });
  });

  if (prefersReducedMotion) {
    return (
      <Tag className={className} style={{ textWrap: 'balance' }}>
        {segments.map((seg, i) => (
          <span
            key={i}
            className={`${seg.italic ? 'italic ' : ''}${seg.className ?? ''}`}
          >
            {seg.text}
            {i < segments.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <div ref={ref}>
      <Tag className={className} style={{ textWrap: 'balance' }}>
        {wordsWithMeta.map((item, idx) => (
          <span
            key={`${item.word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
          >
            <motion.span
              initial={{ opacity: 0, y: '100%' }}
              animate={
                isVisible
                  ? { opacity: 1, y: '0%' }
                  : { opacity: 0, y: '100%' }
              }
              transition={{
                duration: 0.72,
                delay: baseDelay + Math.min(idx * 0.045, 0.35),
                ease: EASE_LUXURY,
              }}
              className={`inline-block ${item.italic ? 'italic ' : ''}${
                item.className ?? ''
              }`}
            >
              {item.word}
            </motion.span>
            {idx < wordsWithMeta.length - 1 ? (
              <span className="sr-only"> </span>
            ) : null}
          </span>
        ))}
      </Tag>
    </div>
  );
}
