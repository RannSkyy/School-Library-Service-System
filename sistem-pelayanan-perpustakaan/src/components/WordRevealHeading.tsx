import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitWords } from '../utils/libraryLogic';

gsap.registerPlugin(ScrollTrigger);

interface WordRevealHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function WordRevealHeading({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  delay = 0,
}: WordRevealHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const words = splitWords(text);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const wordNodes = el.querySelectorAll<HTMLElement>('.word-reveal');
    if (!wordNodes.length || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          wordNodes,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      } else {
        gsap.fromTo(
          wordNodes,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, immediate, delay]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className} style={{ textWrap: 'balance' }}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={`inline-block overflow-hidden align-bottom ${
            index < words.length - 1 ? 'mr-[0.26em]' : ''
          }`}
        >
          <span className="word-reveal inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
