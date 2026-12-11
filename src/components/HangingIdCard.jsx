import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { UserRound, Wifi, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { ImageWithFallback } from './ImageWithFallback';

export function HangingIdCard({ travelTargetRef }) {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tilt tracking on desktop
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // High-fidelity spring physics
  const springConfig = { stiffness: 120, damping: 18, mass: 0.7 };
  const smoothRotateX = useSpring(useTransform(mouseY, [-200, 200], [6, -6]), springConfig);
  const smoothRotateY = useSpring(useTransform(mouseX, [-200, 200], [-8, 8]), springConfig);
  const smoothRotateZ = useSpring(useTransform(mouseX, [-200, 200], [-2.5, 2.5]), springConfig);

  // Gentle scroll parallax & trailing tilt
  const { scrollY } = useScroll();
  const [travelOffset, setTravelOffset] = useState({ x: 0, y: 0, range: 1 });
  const travelX = useSpring(
    useTransform(scrollY, [0, travelOffset.range], [0, travelOffset.x]),
    springConfig
  );
  const travelY = useSpring(
    useTransform(scrollY, [0, travelOffset.range], [0, travelOffset.y]),
    springConfig
  );

  const updateTravelTarget = useCallback(() => {
    const container = containerRef.current;
    const card = cardRef.current;
    const target = document.getElementById('about-photo-target');
    if (!container || !card || !target) return;

    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const scrollPosition = scrollY.get();
    const targetSection = target.closest('section');
    const sectionRect = targetSection?.getBoundingClientRect();
    const scrollPadding = Number.parseFloat(
      window.getComputedStyle(document.documentElement).scrollPaddingTop
    ) || 0;
    const travelRange = sectionRect
      ? sectionRect.top + scrollPosition - scrollPadding
      : targetRect.top + scrollPosition;

    setTravelOffset({
      x: targetRect.left + targetRect.width / 2 - (containerRect.left - travelX.get() + containerRect.width / 2),
      y: targetRect.top + scrollPosition - (containerRect.top + scrollPosition - travelY.get()),
      range: Math.max(1, travelRange),
    });
  }, [scrollY, travelX, travelY]);

  useEffect(() => {
    updateTravelTarget();
    const resizeObserver = new ResizeObserver(updateTravelTarget);
    if (travelTargetRef.current) resizeObserver.observe(travelTargetRef.current);
    const target = document.getElementById('about-photo-target');
    if (target) resizeObserver.observe(target);
    window.addEventListener('resize', updateTravelTarget);
    const measureAfterEntrance = window.setTimeout(updateTravelTarget, 900);
    return () => {
      window.clearTimeout(measureAfterEntrance);
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateTravelTarget);
    };
  }, [travelTargetRef, updateTravelTarget]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const { personal, idCard } = portfolioData;

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[310px] sm:max-w-[340px] md:max-w-[360px] mx-auto select-none"
      style={{
        perspective: '1200px',
        x: prefersReducedMotion ? 0 : travelX,
        y: prefersReducedMotion ? 0 : travelY,
      }}
    >
      {/* 1. Overhead Suspension Anchor Assembly */}
      <div className="w-full flex flex-col items-center">
        {/* Ceiling Mount Bracket */}
        <div className="w-10 h-3 rounded-t-sm bg-[#1E293B] border-b border-[#0F172A] shadow-sm flex items-center justify-center">
          <div className="w-2.5 h-1 rounded-full bg-[#64748B]" />
        </div>

        {/* Thin Braided Lanyard Cord dropping from ceiling */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-[2.5px] h-20 sm:h-24 md:h-28 lanyard-string rounded-full origin-top"
          style={{
            boxShadow: '1px 2px 5px rgba(0,0,0,0.22)',
          }}
        />

        {/* Heavy Metal Clip / Swivel Hook Clamping to Card */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="relative -mt-1 z-20 flex flex-col items-center"
        >
          {/* Swivel Ring */}
          <div className="w-4 h-4 rounded-full border-2 border-slate-400 bg-transparent shadow-sm -mb-1.5" />
          {/* Metal Clip Body */}
          <div className="w-7 h-5 rounded-sm metal-clip flex items-center justify-center shadow-md border border-slate-300">
            <div className="w-3.5 h-1 rounded-full bg-slate-600/40" />
          </div>
          {/* Claws extending through card punch hole */}
          <div className="w-4 h-2 bg-slate-700 rounded-b-sm shadow-inner" />
        </motion.div>
      </div>

      {/* 2. Suspended ID Card rotating around top-center attachment */}
      <motion.div
        ref={cardRef}
        initial={{ y: -60, opacity: 0, rotateZ: 5 }}
        animate={{
          y: 0,
          opacity: 1,
          rotateZ: prefersReducedMotion
            ? 0
            : isHovered
            ? 0
            : [-2.2, 2.2, -2.2],
        }}
        transition={{
          y: { type: 'spring', damping: 20, stiffness: 110, delay: 0.2 },
          opacity: { duration: 0.8 },
          rotateZ: {
            repeat: Infinity,
            duration: 6.2,
            ease: 'easeInOut',
          },
        }}
        style={{
          transformOrigin: 'top center',
          rotateX: prefersReducedMotion ? 0 : smoothRotateX,
          rotateY: prefersReducedMotion ? 0 : smoothRotateY,
          rotateZ: prefersReducedMotion ? 0 : smoothRotateZ,
        }}
        className="relative preserve-3d -mt-1 cursor-grab active:cursor-grabbing"
      >
        {/* Soft Dynamic Shadow beneath card following rotation */}
        <motion.div
          className="absolute -inset-3 rounded-2xl bg-[#181818]/15 blur-xl -z-10 pointer-events-none"
          animate={{
            scale: isHovered ? 1.04 : 0.96,
            opacity: isHovered ? 0.22 : 0.14,
            y: isHovered ? 16 : 9,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Card Body Outer Sleeve (Laminated Frosted Badge) */}
        <div className="relative rounded-2xl p-4 sm:p-5 bg-[#FAF8F5] text-[#181818] border border-[#181818]/15 shadow-card-hanging overflow-hidden">
          {/* Subtle paper grain */}
          <div className="absolute inset-0 paper-grain opacity-40 pointer-events-none" />

          {/* Badge punch slot cutout at top */}
          <div className="w-12 h-2.5 mx-auto -mt-1 mb-3 rounded-full bg-[#EAE6DC] border border-[#181818]/25 shadow-inner" />

          {/* Portfolio identity */}
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#181818]/10 text-[9px] font-mono tracking-wider text-[#71717A]">
            <div className="flex items-center space-x-1.5">
              <UserRound className="w-3.5 h-3.5 text-[#1E3A8A]" />
              <span className="font-semibold text-[#181818]">{idCard.cardId}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-[#1E3A8A] font-semibold">{idCard.edition}</span>
            </div>
          </div>

          {/* Portrait Image Frame (Real Photograph of Nafeeza U) */}
          <div className="relative rounded-xl overflow-hidden border border-[#181818]/15 bg-[#EAE6DC] mb-3.5 shadow-sm group">
            <ImageWithFallback
              src={idCard.portrait}
              alt={personal.name}
              aspectRatio="aspect-[4/4.5]"
              category="PORTRAIT"
              className="w-full h-auto object-cover object-top filter contrast-[1.02] brightness-[0.99] transition-transform duration-700 group-hover:scale-105"
            />

            {/* Holographic Chip Accent */}
            <div className="absolute top-2 left-2 w-7 h-5 rounded chip-gradient border border-amber-600/40 shadow-sm flex items-center justify-center">
              <div className="w-4 h-3 rounded-sm border border-amber-800/30 flex items-center justify-center">
                <Wifi className="w-2.5 h-2.5 text-amber-900 rotate-90" />
              </div>
            </div>

            {/* Portfolio caption */}
            <div className="absolute bottom-2 left-2 right-2 px-2 py-1 bg-[#181818]/75 backdrop-blur-sm rounded flex items-center justify-between text-[8px] font-mono text-[#FAF8F5]">
              <span className="tracking-widest">PORTFOLIO PROFILE</span>
              <span>{personal.location}</span>
            </div>
          </div>

          {/* Identity Information */}
          <div className="space-y-0.5 mb-3">
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#181818]">
                {personal.name}
              </h3>
              <span className="font-mono text-[8.5px] uppercase px-1.5 py-0.5 rounded bg-[#181818]/5 text-[#181818] border border-[#181818]/10 font-semibold">
                {personal.role}
              </span>
            </div>
            <p className="font-sans text-xs font-medium text-[#1E3A8A]">
              Data Analysis · Reporting · BI
            </p>
            <p className="font-mono text-[9.5px] text-[#71717A] tracking-wide">
              LOC: {personal.location} • {personal.availability}
            </p>
          </div>

          <div className="pt-3 border-t border-[#181818]/10 flex items-center justify-between">
            <div className="text-[8px] font-mono leading-tight text-[#71717A]">
              <span className="block text-[#181818] font-bold tracking-wider">OPEN TO OPPORTUNITIES</span>
              <span>{personal.availability}</span>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-1 text-[9px] font-mono font-semibold uppercase tracking-wide text-[#1E3A8A] hover:text-[#181818]"
            >
              <Mail className="w-3 h-3" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
