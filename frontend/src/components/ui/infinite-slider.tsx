'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'motion/react';
import { cn } from '@/lib/utils';

type InfiniteSliderProps = {
  children: React.ReactNode;
  className?: string;
  direction?: 'horizontal' | 'vertical';
  speed?: number;
  speedOnHover?: number;
  gap?: number;
};

export function InfiniteSlider({
  children,
  className,
  direction = 'horizontal',
  speed = 100,
  speedOnHover,
  gap = 0,
}: InfiniteSliderProps) {
  const copyRef = useRef<HTMLDivElement>(null);
  const [contentSize, setContentSize] = useState(0);
  const [currentSpeed, setCurrentSpeed] = useState(speed);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [cycle, setCycle] = useState(0);
  const translation = useMotionValue(0);

  useEffect(() => {
    const el = copyRef.current;
    if (!el) return;

    const measure = () => {
      const size = direction === 'horizontal' ? el.offsetWidth : el.offsetHeight;
      setContentSize(size + gap);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, gap]);

  useEffect(() => {
    if (!contentSize) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (isTransitioning) {
      const remaining = Math.abs(-contentSize - translation.get());
      const controls = animate(translation, [translation.get(), -contentSize], {
        ease: 'linear',
        duration: remaining / currentSpeed,
        onComplete: () => {
          setIsTransitioning(false);
          setCycle((value) => value + 1);
        },
      });
      return () => controls.stop();
    }

    translation.set(0);
    const controls = animate(translation, [0, -contentSize], {
      ease: 'linear',
      duration: contentSize / currentSpeed,
      repeat: Infinity,
      repeatType: 'loop',
      repeatDelay: 0,
    });
    return () => controls.stop();
  }, [contentSize, currentSpeed, isTransitioning, cycle, translation]);

  const hoverProps = speedOnHover
    ? {
        onHoverStart: () => {
          setIsTransitioning(true);
          setCurrentSpeed(speedOnHover);
        },
        onHoverEnd: () => {
          setIsTransitioning(true);
          setCurrentSpeed(speed);
        },
      }
    : {};

  const columnClass = cn(
    'flex shrink-0',
    direction === 'horizontal' ? 'flex-row' : 'w-full flex-col'
  );

  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        className={cn('flex', direction === 'horizontal' ? 'w-max' : 'w-full')}
        style={{
          ...(direction === 'horizontal' ? { x: translation } : { y: translation }),
          gap: `${gap}px`,
          flexDirection: direction === 'horizontal' ? 'row' : 'column',
        }}
        {...hoverProps}
      >
        <div ref={copyRef} className={columnClass} style={{ gap: `${gap}px` }}>
          {children}
        </div>
        <div className={columnClass} style={{ gap: `${gap}px` }} aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
