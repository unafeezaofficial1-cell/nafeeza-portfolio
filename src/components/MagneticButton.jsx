import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

/**
 * Magnetic button that subtly pulls toward the cursor on hover.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  strength = 0.25,
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.2 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = (e.clientX - centerX) * strength;
    const distanceY = (e.clientY - centerY) * strength;
    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: prefersReducedMotion ? 0 : smoothX,
        y: prefersReducedMotion ? 0 : smoothY,
      }}
      whileTap={{ scale: 0.97 }}
      className={`relative inline-flex items-center justify-center cursor-pointer transition-colors ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

