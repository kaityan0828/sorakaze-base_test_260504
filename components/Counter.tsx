'use client';

import { useEffect, useRef, useState } from 'react';

export default function Counter() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const animateCount = (target: number, duration: number = 2000): Promise<void> => {
    return new Promise((resolve) => {
      const start = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - start;
        if (elapsed >= duration) {
          clearInterval(interval);
          resolve();
        }
      }, 16);
    });
  };

  useEffect(() => {
    if (isVisible) {
      animateCount(120);
      animateCount(4);
      animateCount(2025);
      animateCount(2027);
    }
  }, [isVisible]);

  return <div ref={ref} />;
}
