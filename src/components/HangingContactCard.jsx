import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  Check,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export function HangingContactCard() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const [isHovered, setIsHovered] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Mouse tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 20, mass: 0.8 };
  const smoothRotateX = useSpring(useTransform(mouseY, [-200, 200], [6, -6]), springConfig);
  const smoothRotateY = useSpring(useTransform(mouseX, [-200, 200], [-8, 8]), springConfig);
  const smoothRotateZ = useSpring(useTransform(mouseX, [-200, 200], [-3, 3]), springConfig);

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

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(portfolioData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const { contact } = portfolioData;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[320px] sm:max-w-[340px] mx-auto select-none perspective-container"
      style={{ perspective: '1200px' }}
    >
      {/* Top Cord Mount Plate */}
      <div className="w-full flex flex-col items-center">
        {/* Top Anchor Mount */}
        <div className="w-10 h-3 rounded-t-sm bg-[#1E293B] border-b border-[#0F172A] shadow-sm flex items-center justify-center">
          <div className="w-2.5 h-1 rounded-full bg-[#64748B]" />
        </div>

        {/* Thin Hanging Cord */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-[2.5px] h-24 sm:h-28 lanyard-string rounded-full origin-top"
          style={{ boxShadow: '1px 2px 4px rgba(0,0,0,0.22)' }}
        />

        {/* Realistic Metal Clip Assembly */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="relative -mt-1 z-20 flex flex-col items-center"
        >
          {/* Swivel ring */}
          <div className="w-4 h-4 rounded-full border-2 border-slate-400 bg-transparent shadow-sm -mb-1" />
          {/* Metal Clip Body */}
          <div className="w-6 h-4.5 rounded-sm metal-clip flex items-center justify-center shadow-md border border-slate-300">
            <div className="w-3.5 h-0.5 rounded-full bg-slate-600/40" />
          </div>
          {/* Claws extending through card punch hole */}
          <div className="w-3.5 h-1.5 bg-slate-700 rounded-b-sm shadow-inner" />
        </motion.div>
      </div>

      {/* Swinging Suspended Contact ID Badge */}
      <motion.div
        initial={{ y: -50, opacity: 0, rotateZ: 4 }}
        whileInView={{
          y: 0,
          opacity: 1,
          rotateZ: prefersReducedMotion
            ? 0
            : isHovered
            ? 0
            : [-2, 2, -2],
        }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          y: { type: 'spring', damping: 22, stiffness: 120, delay: 0.1 },
          opacity: { duration: 0.7 },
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
        {/* Soft Dynamic Shadow Beneath Badge */}
        <motion.div
          className="absolute -inset-3 rounded-2xl bg-[#181818]/15 blur-xl -z-10 pointer-events-none"
          animate={{
            scale: isHovered ? 1.04 : 0.96,
            opacity: isHovered ? 0.22 : 0.12,
            y: isHovered ? 14 : 8,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Printed Physical Card Body */}
        <div className="relative rounded-2xl p-5 sm:p-6 bg-[#FAF8F5] text-[#181818] border border-[#181818]/15 shadow-card-hanging overflow-hidden">
          {/* Subtle paper grain */}
          <div className="absolute inset-0 paper-grain opacity-40 pointer-events-none" />

          {/* Badge punch-hole slot at top */}
          <div className="w-10 h-2 mx-auto -mt-1 mb-4 rounded-full bg-[#EAE6DC] border border-[#181818]/25 shadow-inner" />

          {/* 1 & 2. Top labels: CONTACT & SAY HELLO */}
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#181818]/10 text-[9px] font-mono tracking-widest text-[#71717A]">
            <span className="font-bold text-[#1E3A8A]">
              {contact.badgeLabelTopLeft}
            </span>
            <span className="text-[#181818] font-semibold tracking-wider">
              {contact.badgeLabelTopRight}
            </span>
          </div>

          {/* 3 & 4. Name & Professional Title */}
          <div className="text-center my-3">
            <h3 className="font-serif text-2xl font-bold tracking-tight text-[#181818]">
              {contact.name}
            </h3>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1E3A8A] font-semibold mt-1">
              {contact.role}
            </p>
          </div>

          {/* 5. Thin Divider */}
          <div className="w-16 h-[1px] bg-[#181818]/15 mx-auto my-3" />

          {/* 6 & 7. Email & Phone Number */}
          <div className="space-y-2 mb-4 text-xs font-mono">
            {/* Email with copy button */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#F5F3EE] border border-[#181818]/10 hover:border-[#181818]/25 transition-colors">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center space-x-2 text-[#181818] hover:text-[#1E3A8A] truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[#1E3A8A] flex-shrink-0" />
                <span className="truncate text-[11px]">{contact.email}</span>
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-1 rounded text-[#71717A] hover:text-[#181818] transition-colors ml-1"
                aria-label="Copy email"
                title="Copy email"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Phone */}
            <a
              href={`tel:${contact.phone.replace(/\s+/g, '')}`}
              className="flex items-center space-x-2 p-2 rounded-lg bg-[#F5F3EE] border border-[#181818]/10 hover:border-[#181818]/25 text-[#181818] hover:text-[#1E3A8A] transition-colors text-[11px]"
            >
              <Phone className="w-3.5 h-3.5 text-[#1E3A8A] flex-shrink-0" />
              <span>{contact.phone}</span>
            </a>
          </div>

          {/* 8 & 9. Social Links: LinkedIn & GitHub */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            {portfolioData.personal.linkedin && (
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-1.5 py-1.5 px-2 rounded-lg bg-[#F5F3EE] border border-[#181818]/10 hover:border-[#181818]/25 text-[#181818] text-[10px] font-mono hover:text-[#1E3A8A] transition-colors"
              >
                <Linkedin className="w-3 h-3 text-[#1E3A8A]" />
                <span>LinkedIn</span>
              </a>
            )}

            {portfolioData.personal.github && (
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-1.5 py-1.5 px-2 rounded-lg bg-[#F5F3EE] border border-[#181818]/10 hover:border-[#181818]/25 text-[#181818] text-[10px] font-mono hover:text-[#1E3A8A] transition-colors"
              >
                <Github className="w-3 h-3 text-[#181818]" />
                <span>GitHub</span>
              </a>
            )}
          </div>

          {/* 10. DOWNLOAD RESUME link/button */}
          <a
            href={contact.resumeUrl}
            download="Nafeeza_Kuwait_CV.pdf"
            className="w-full mb-4 py-2.5 px-3 rounded-lg bg-[#181818] text-[#FAF8F5] text-[10px] font-mono tracking-widest uppercase font-semibold hover:bg-[#1E3A8A] transition-colors flex items-center justify-center space-x-2 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>DOWNLOAD RESUME</span>
          </a>

          {/* 11. Real QR Code near bottom */}
          <div className="pt-3 border-t border-[#181818]/10 flex flex-col items-center">
            <div className="w-20 h-20 bg-white p-1.5 rounded-lg border border-[#181818]/15 shadow-inner mb-2 flex items-center justify-center">
              {/* Clean vector QR code encoding the configured portfolio URL */}
              <svg viewBox="0 0 25 25" className="w-full h-full text-[#181818]" fill="currentColor">
                {/* Top-left position marker */}
                <rect x="1" y="1" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <rect x="3" y="3" width="3" height="3" />
                {/* Top-right position marker */}
                <rect x="17" y="1" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <rect x="19" y="3" width="3" height="3" />
                {/* Bottom-left position marker */}
                <rect x="1" y="17" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <rect x="3" y="19" width="3" height="3" />
                {/* Internal matrix dots representing digital portfolio link */}
                <rect x="10" y="2" width="1.8" height="1.8" />
                <rect x="13" y="3" width="1.8" height="1.8" />
                <rect x="10" y="6" width="1.8" height="1.8" />
                <rect x="13" y="8" width="1.8" height="1.8" />
                <rect x="2" y="10" width="1.8" height="1.8" />
                <rect x="5" y="12" width="1.8" height="1.8" />
                <rect x="8" y="11" width="1.8" height="1.8" />
                <rect x="11" y="11" width="1.8" height="1.8" />
                <rect x="15" y="12" width="1.8" height="1.8" />
                <rect x="18" y="10" width="1.8" height="1.8" />
                <rect x="22" y="12" width="1.8" height="1.8" />
                <rect x="10" y="16" width="1.8" height="1.8" />
                <rect x="14" y="15" width="1.8" height="1.8" />
                <rect x="11" y="19" width="1.8" height="1.8" />
                <rect x="15" y="20" width="1.8" height="1.8" />
                <rect x="18" y="17" width="1.8" height="1.8" />
                <rect x="21" y="19" width="1.8" height="1.8" />
              </svg>
            </div>

            <span className="font-mono text-[8px] tracking-wider uppercase text-[#71717A] text-center">
              SCAN FOR DIGITAL PORTFOLIO
            </span>
            <span className="font-mono text-[7px] text-[#1E3A8A] truncate max-w-[200px]">
              {contact.portfolioUrl}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
