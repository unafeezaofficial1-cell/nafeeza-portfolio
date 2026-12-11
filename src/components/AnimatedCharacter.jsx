import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Sparkles } from 'lucide-react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export function AnimatedCharacter({ interest, index }) {
  const [active, setActive] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();

  const toggleActive = () => setActive(!active);

  // Render character visual based on archetype
  const renderCharacterIllustration = () => {
    switch (interest.archetype) {
      case 'webdev':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none">
            {/* Ambient Shadow */}
            <ellipse cx="100" cy="180" rx="60" ry="10" fill="#181818" opacity="0.1" />

            {/* Desk Surface */}
            <rect x="25" y="160" width="150" height="8" rx="3" fill="#D4CEBF" stroke="#181818" strokeWidth="1.5" />

            {/* Floating Browser Window */}
            <g transform="translate(30, 45)">
              <rect x="0" y="0" width="70" height="50" rx="4" fill="#0F172A" stroke="#181818" strokeWidth="1.2" />
              <rect x="0" y="0" width="70" height="10" rx="4" fill="#1E293B" />
              <circle cx="6" cy="5" r="1.5" fill="#EF4444" />
              <circle cx="11" cy="5" r="1.5" fill="#F59E0B" />
              <circle cx="16" cy="5" r="1.5" fill="#10B981" />
              {/* Mini web layout */}
              <rect x="6" y="15" width="22" height="4" fill="#38BDF8" rx="1" />
              <rect x="6" y="23" width="58" height="18" fill="#1E293B" rx="2" />
              <rect x="10" y="27" width="15" height="10" fill="#2563EB" rx="1" />
              <rect x="29" y="27" width="30" height="3" fill="#94A3B8" rx="0.5" />
              <rect x="29" y="33" width="20" height="3" fill="#94A3B8" rx="0.5" />
            </g>

            {/* Character Torso with Hijab */}
            <motion.path
              d="M 68 160 C 70 125 84 108 100 105 C 116 108 130 125 132 160 Z"
              fill="#1E3A8A"
              stroke="#181818"
              strokeWidth="1.5"
              animate={prefersReducedMotion ? {} : { y: [0, -2, 0] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
            />

            {/* Draped Hijab & Face */}
            <motion.g
              animate={prefersReducedMotion ? {} : { y: [0, -3, 0], rotate: [0, 1, 0, -1, 0] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              {/* Hijab wrap */}
              <path d="M 76 110 C 70 65 80 44 100 44 C 120 44 130 65 124 110 C 118 125 110 135 100 135 C 90 135 82 125 76 110 Z" fill="#1E293B" stroke="#181818" strokeWidth="1.5" />
              {/* Face Opening */}
              <ellipse cx="100" cy="82" rx="18" ry="22" fill="#FDE68A" />

              {/* Eyeglasses */}
              <rect x="87" y="76" width="11" height="9" rx="2" fill="none" stroke="#2563EB" strokeWidth="1.5" />
              <rect x="102" y="76" width="11" height="9" rx="2" fill="none" stroke="#2563EB" strokeWidth="1.5" />
              <line x1="98" y1="80" x2="102" y2="80" stroke="#2563EB" strokeWidth="1.5" />

              {/* Blinking Eyes */}
              <motion.g
                animate={prefersReducedMotion ? {} : { scaleY: [1, 1, 0.1, 1, 1] }}
                transition={{ repeat: Infinity, duration: 3.5, times: [0, 0.45, 0.5, 0.55, 1] }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <circle cx="92" cy="80" r="2" fill="#181818" />
                <circle cx="107" cy="80" r="2" fill="#181818" />
              </motion.g>

              {/* Cheerful smile */}
              <path d="M 95 93 Q 100 97 105 93" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>

            {/* Laptop Base */}
            <polygon points="75,160 125,160 120,152 80,152" fill="#64748B" stroke="#181818" strokeWidth="1.2" />

            {/* Floating Syntax Elements */}
            <motion.text
              x="145"
              y="70"
              fontFamily="monospace"
              fontSize="14"
              fontWeight="bold"
              fill="#2563EB"
              animate={prefersReducedMotion ? {} : { y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            >
              &lt;/&gt;
            </motion.text>
            <motion.text
              x="140"
              y="110"
              fontFamily="monospace"
              fontSize="16"
              fontWeight="bold"
              fill="#10B981"
              animate={prefersReducedMotion ? {} : { y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2.4, delay: 0.4, ease: 'easeInOut' }}
            >
              &#123; &#125;
            </motion.text>
          </svg>
        );

      case 'automation':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none">
            {/* Shadow */}
            <ellipse cx="100" cy="180" rx="60" ry="10" fill="#181818" opacity="0.1" />

            {/* Desk Surface */}
            <rect x="25" y="160" width="150" height="8" rx="3" fill="#D4CEBF" stroke="#181818" strokeWidth="1.5" />

            {/* Automation Pipeline Nodes in background */}
            <g stroke="#10B981" strokeWidth="1.5" strokeDasharray="3,2">
              <line x1="40" y1="90" x2="70" y2="65" />
              <line x1="70" y1="65" x2="130" y2="65" />
              <line x1="130" y1="65" x2="160" y2="90" />
            </g>

            {/* Glowing Pipeline Nodes */}
            <circle cx="40" cy="90" r="7" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
            <circle cx="40" cy="90" r="2.5" fill="#10B981" />
            <circle cx="160" cy="90" r="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="160" cy="90" r="2.5" fill="#38BDF8" />

            {/* Rotating Gear Icon */}
            <motion.g
              transform="translate(100, 45)"
              animate={prefersReducedMotion ? {} : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <circle cx="0" cy="0" r="9" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="3" fill="#F59E0B" />
              <line x1="0" y1="-12" x2="0" y2="12" stroke="#F59E0B" strokeWidth="2" />
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#F59E0B" strokeWidth="2" />
            </motion.g>

            {/* Character Torso with Hijab */}
            <motion.path
              d="M 68 160 C 70 120 84 105 100 102 C 116 105 130 120 132 160 Z"
              fill="#0F172A"
              stroke="#181818"
              strokeWidth="1.5"
              animate={prefersReducedMotion ? {} : { y: [0, -2, 0] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            />

            {/* Head & Hijab */}
            <motion.g
              animate={prefersReducedMotion ? {} : { y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <path d="M 76 110 C 70 65 80 44 100 44 C 120 44 130 65 124 110 C 118 125 110 135 100 135 C 90 135 82 125 76 110 Z" fill="#334155" stroke="#181818" strokeWidth="1.5" />
              <ellipse cx="100" cy="82" rx="18" ry="22" fill="#FDE68A" />

              {/* Glasses */}
              <rect x="87" y="76" width="11" height="9" rx="2" fill="none" stroke="#10B981" strokeWidth="1.5" />
              <rect x="102" y="76" width="11" height="9" rx="2" fill="none" stroke="#10B981" strokeWidth="1.5" />
              <line x1="98" y1="80" x2="102" y2="80" stroke="#10B981" strokeWidth="1.5" />

              {/* Eyes */}
              <circle cx="92" cy="80" r="2" fill="#181818" />
              <circle cx="107" cy="80" r="2" fill="#181818" />

              {/* Smile */}
              <path d="M 95 93 Q 100 97 105 93" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>

            {/* Copilot AI Sparkle */}
            <motion.g
              animate={prefersReducedMotion ? {} : { scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <polygon points="150,120 153,126 159,129 153,132 150,138 147,132 141,129 147,126" fill="#10B981" />
            </motion.g>
          </svg>
        );

      case 'analytics':
      default:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none">
            {/* Shadow */}
            <ellipse cx="100" cy="180" rx="60" ry="10" fill="#181818" opacity="0.1" />

            {/* Desk Surface */}
            <rect x="25" y="160" width="150" height="8" rx="3" fill="#D4CEBF" stroke="#181818" strokeWidth="1.5" />

            {/* Character Torso with Hijab */}
            <motion.path
              d="M 68 160 C 70 120 84 105 100 102 C 116 105 130 120 132 160 Z"
              fill="#1E3A8A"
              stroke="#181818"
              strokeWidth="1.5"
              animate={prefersReducedMotion ? {} : { y: [0, -2, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            />

            {/* Head & Hijab */}
            <motion.g
              animate={prefersReducedMotion ? {} : { y: [0, -3, 0], rotate: [0, 2, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            >
              <path d="M 76 110 C 70 65 80 44 100 44 C 120 44 130 65 124 110 C 118 125 110 135 100 135 C 90 135 82 125 76 110 Z" fill="#1E293B" stroke="#181818" strokeWidth="1.5" />
              <ellipse cx="100" cy="82" rx="18" ry="22" fill="#FDE68A" />

              {/* Glasses */}
              <rect x="87" y="76" width="11" height="9" rx="2" fill="none" stroke="#2563EB" strokeWidth="1.5" />
              <rect x="102" y="76" width="11" height="9" rx="2" fill="none" stroke="#2563EB" strokeWidth="1.5" />
              <line x1="98" y1="80" x2="102" y2="80" stroke="#2563EB" strokeWidth="1.5" />

              {/* Eyes */}
              <circle cx="92" cy="80" r="2" fill="#181818" />
              <circle cx="107" cy="80" r="2" fill="#181818" />

              {/* Smile */}
              <path d="M 95 93 Q 100 97 105 93" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>

            {/* Interactive Data Bar Chart on Left */}
            <g transform="translate(32, 115)">
              <line x1="0" y1="40" x2="50" y2="40" stroke="#181818" strokeWidth="1.5" />
              <line x1="0" y1="0" x2="0" y2="40" stroke="#181818" strokeWidth="1.5" />

              {/* Animated Bars */}
              <motion.rect
                x="6"
                y="18"
                width="7"
                height="22"
                rx="1"
                fill="#38BDF8"
                stroke="#181818"
                strokeWidth="1"
                animate={prefersReducedMotion ? {} : { height: [22, 30, 22], y: [18, 10, 18] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              />
              <motion.rect
                x="18"
                y="10"
                width="7"
                height="30"
                rx="1"
                fill="#2563EB"
                stroke="#181818"
                strokeWidth="1"
                animate={prefersReducedMotion ? {} : { height: [30, 16, 30], y: [10, 24, 10] }}
                transition={{ repeat: Infinity, duration: 2.5, delay: 0.3, ease: 'easeInOut' }}
              />
              <motion.rect
                x="30"
                y="14"
                width="7"
                height="26"
                rx="1"
                fill="#F59E0B"
                stroke="#181818"
                strokeWidth="1"
                animate={prefersReducedMotion ? {} : { height: [26, 34, 26], y: [14, 6, 14] }}
                transition={{ repeat: Infinity, duration: 2.2, delay: 0.6, ease: 'easeInOut' }}
              />
            </g>

            {/* Rising Trend Line on Right */}
            <g transform="translate(130, 115)">
              <motion.path
                d="M 5 35 L 20 22 L 32 28 L 48 8"
                stroke="#EF4444"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                animate={prefersReducedMotion ? {} : { pathLength: [0.7, 1, 0.7] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              />
              <circle cx="48" cy="8" r="3.5" fill="#EF4444" />
            </g>
          </svg>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className="relative flex flex-col items-center"
    >
      {/* Interactive Speech / Thought Bubble */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="absolute -top-24 sm:-top-28 z-30 w-64 sm:w-72 p-4 bg-[#181818] text-[#FAF8F5] rounded-xl shadow-2xl border border-white/10 pointer-events-none"
          >
            <div className="flex items-start space-x-2 mb-1.5">
              <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="font-serif italic text-sm text-[#FAF8F5] leading-snug">
                "{interest.quote}"
              </p>
            </div>
            <p className="font-mono text-[10px] text-zinc-400 pl-6 leading-tight">
              INSIGHT: {interest.funFact}
            </p>
            {/* Bubble Tail */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#181818] rotate-45 border-r border-b border-white/10" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Character Card Frame */}
      <div
        onClick={toggleActive}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        className="w-full cursor-pointer group bg-[#FAF8F5] rounded-2xl p-6 border border-[#181818]/15 shadow-paper transition-all duration-300 hover:shadow-paper-lg hover:border-[#181818]/30 flex flex-col items-center"
      >
        {/* Character Illustration Viewport */}
        <div className="w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center relative">
          {renderCharacterIllustration()}
        </div>

        {/* Character Metadata */}
        <div className="w-full text-center mt-4 pt-4 border-t border-[#181818]/10">
          <div className="flex items-center justify-center space-x-1.5 mb-1 text-xs font-mono text-[#1E3A8A]">
            <span className="font-bold tracking-wider">{interest.role}</span>
          </div>
          <h4 className="font-serif text-lg font-semibold text-[#181818] group-hover:text-[#1E3A8A] transition-colors">
            {interest.title}
          </h4>
          <p className="font-mono text-[10px] tracking-widest uppercase text-[#71717A] mt-2 flex items-center justify-center space-x-1">
            <MessageSquare className="w-3 h-3" />
            <span>Tap to reveal insight</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
