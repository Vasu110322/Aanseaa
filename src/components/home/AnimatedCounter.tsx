import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, decimals = 0, suffix = '', duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-50px 0px" });

  const [prevIsInView, setPrevIsInView] = useState(isInView);
  if (isInView !== prevIsInView) {
    setPrevIsInView(isInView);
    if (!isInView) {
      setCount(0);
    }
  }

  useEffect(() => {
    if (!isInView || value <= 0) return;

    let startTime: number | null = null;
      let animationFrameId: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / 1000;
        const progressPercentage = Math.min(progress / duration, 1);
        const easedProgress = progressPercentage * (2 - progressPercentage);
        const currentValue = easedProgress * value;
        setCount(currentValue);

        if (progress < duration) {
          animationFrameId = requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };

      animationFrameId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(animationFrameId);
      };
  }, [isInView, value, duration]);

  return <span ref={ref}>{count.toFixed(decimals)}{suffix}</span>;
};

export default AnimatedCounter;
