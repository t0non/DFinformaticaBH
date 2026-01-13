"use client";

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // in ms
  duration?: number; // in ms
  threshold?: number; // 0 to 1
  once?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number; // px
  scale?: boolean;
}

const ScrollReveal = ({
  children,
  className,
  delay = 0,
  duration = 800,
  threshold = 0.1,
  once = true,
  direction = 'up',
  distance = 20,
  scale = false,
}: ScrollRevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, once]);

  const getInitialTransform = () => {
    const baseTransform = (() => {
      switch (direction) {
        case 'up': return `translateY(${distance}px)`;
        case 'down': return `translateY(-${distance}px)`;
        case 'left': return `translateX(${distance}px)`;
        case 'right': return `translateX(-${distance}px)`;
        case 'none': return '';
        default: return `translateY(${distance}px)`;
      }
    })();

    if (scale) {
      return `${baseTransform} scale(0.9)`;
    }

    return baseTransform || 'none';
  };

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out will-change-[opacity,transform]",
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : getInitialTransform(),
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
