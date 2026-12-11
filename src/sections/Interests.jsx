import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

// ─── Web Development Card ───────────────────────────────────────────────────
function WebDevIllustration({ isHovered }) {
  const panels = [
    { y: 0, x: 0, w: '100%', h: '100%', opacity: 0.9, z: 0 },
    { y: -8, x: 6, w: '90%', h: '90%', opacity: 0.7, z: 1 },
    { y: -16, x: 12, w: '80%', h: '80%', opacity: 0.5, z: 2 },
    { y: -24, x: 18, w: '70%', h: '70%', opacity: 0.35, z: 3 },
  ];

  return (
    <div className="relative h-36 w-full flex items-center justify-center" style={{ perspective: '400px' }}>
      {panels.map((p, i) => (
        <motion.div
          key={i}
          animate={{
            y: isHovered ? p.y * 2.5 : p.y * 0.6,
            x: isHovered ? p.x * 1.5 : p.x,
            rotateX: isHovered ? -8 : 0,
            rotateY: isHovered ? 4 : 0,
            opacity: p.opacity,
          }}
          transition={{ type: 'spring', stiffness: 160, damping: 22, delay: i * 0.04 }}
          className="absolute rounded-lg border border-[#1E3A8A]/20 bg-gradient-to-br from-[#EEF2FF] to-[#F5F3EE] shadow-sm"
          style={{
            width: p.w,
            height: p.h,
            zIndex: p.z,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Mini browser chrome on top panel */}
          {i === 0 && (
            <div className="p-2">
              <div className="flex items-center space-x-1 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]/60" />
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]/60" />
                <span className="w-2 h-2 rounded-full bg-[#10B981]/60" />
                <div className="ml-2 h-2 flex-1 rounded bg-[#181818]/8" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 rounded bg-[#1E3A8A]/15 w-3/4" />
                <div className="h-2 rounded bg-[#181818]/8 w-full" />
                <div className="h-2 rounded bg-[#181818]/8 w-2/3" />
                <div className="flex gap-1 mt-2">
                  <div className="h-5 rounded bg-[#1E3A8A]/20 flex-1" />
                  <div className="h-5 rounded bg-[#38BDF8]/20 w-1/3" />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

// ─── AI Automation Card ──────────────────────────────────────────────────────
const NODES = [
  { cx: 50, cy: 28, r: 14, label: 'INPUT', color: '#1E3A8A' },
  { cx: 20, cy: 65, r: 11, label: 'SQL', color: '#3B82F6' },
  { cx: 80, cy: 65, r: 11, label: 'ML', color: '#6366F1' },
  { cx: 35, cy: 100, r: 10, label: 'API', color: '#10B981' },
  { cx: 65, cy: 100, r: 10, label: 'BI', color: '#10B981' },
  { cx: 50, cy: 132, r: 12, label: 'OUTPUT', color: '#181818' },
];
const EDGES = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5],
];

function AutomationIllustration({ isHovered, inView }) {
  return (
    <div className="relative h-36 w-full flex items-center justify-center">
      <svg viewBox="0 0 100 148" className="w-36 h-36" style={{ overflow: 'visible' }}>
        {/* Edges */}
        {EDGES.map(([a, b], i) => {
          const n1 = NODES[a];
          const n2 = NODES[b];
          return (
            <motion.line
              key={i}
              x1={n1.cx} y1={n1.cy}
              x2={n2.cx} y2={n2.cy}
              stroke={isHovered ? '#1E3A8A' : '#181818'}
              strokeWidth="1"
              strokeDasharray="3 2"
              strokeOpacity={0.4}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: 'easeOut' }}
            />
          );
        })}

        {/* Nodes */}
        {NODES.map((n, i) => (
          <g key={i}>
            <motion.circle
              cx={n.cx} cy={n.cy} r={n.r}
              fill={n.color}
              fillOpacity={0.12}
              stroke={n.color}
              strokeWidth="1.2"
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 200 }}
              style={{ originX: `${n.cx}px`, originY: `${n.cy}px` }}
            />
            <text
              x={n.cx} y={n.cy + 0.5 + (n.r > 12 ? 3.5 : 3)}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={n.r > 12 ? "5" : "4.2"}
              fill={n.color}
              fontFamily="monospace"
              fontWeight="600"
              style={{ userSelect: 'none' }}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ─── Data Visualization Card ─────────────────────────────────────────────────
const BAR_DATA = [
  { label: 'SQL', height: 65, color: '#1E3A8A' },
  { label: 'Py', height: 55, color: '#3B82F6' },
  { label: 'Tbl', height: 80, color: '#6366F1' },
  { label: 'AxSL', height: 45, color: '#38BDF8' },
  { label: 'BI', height: 70, color: '#1E3A8A' },
];

function DataVizIllustration({ isHovered, inView }) {
  return (
    <div className="relative h-36 w-full px-4 flex items-end justify-center gap-2">
      {/* Bar chart */}
      {BAR_DATA.map((bar, i) => (
        <div key={i} className="flex flex-col items-center gap-1" style={{ flex: 1 }}>
          <motion.div
            className="w-full rounded-t-sm relative overflow-hidden"
            style={{ backgroundColor: bar.color + '22', border: `1px solid ${bar.color}44` }}
            initial={{ height: 0 }}
            animate={inView ? { height: isHovered ? bar.height * 1.1 : bar.height } : { height: 0 }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 20,
              delay: i * 0.08,
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-t-sm"
              style={{ backgroundColor: bar.color }}
              initial={{ scaleY: 0, transformOrigin: 'bottom' }}
              animate={inView ? { scaleY: isHovered ? 0.6 : 0.35 } : { scaleY: 0 }}
              transition={{ delay: i * 0.08 + 0.2, type: 'spring', stiffness: 150 }}
            />
          </motion.div>
          <span className="font-mono text-[7px] text-[#71717A] tracking-wide">{bar.label}</span>
        </div>
      ))}

      {/* Line graph overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <motion.polyline
          points="10,60 26,50 42,35 58,55 74,38 90,30"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.4 }}
        />
        {/* Dot markers */}
        {[[10,60],[26,50],[42,35],[58,55],[74,38],[90,30]].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x} cy={y} r={isHovered ? 2 : 1.5}
            fill="#38BDF8"
            fillOpacity={0.7}
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.5 + i * 0.1 }}
          />
        ))}
      </svg>
    </div>
  );
}

// ─── Card wrapper ─────────────────────────────────────────────────────────────
const CARD_CONFIGS = [
  {
    id: 'interest-webdev',
    archetype: 'webdev',
    accentColor: '#1E3A8A',
    accentLight: '#EEF2FF',
    Illustration: WebDevIllustration,
  },
  {
    id: 'interest-automation',
    archetype: 'automation',
    accentColor: '#10B981',
    accentLight: '#ECFDF5',
    Illustration: AutomationIllustration,
  },
  {
    id: 'interest-analytics',
    archetype: 'analytics',
    accentColor: '#6366F1',
    accentLight: '#EEF2FF',
    Illustration: DataVizIllustration,
  },
];

function InterestCard({ interest, config, index, prefersReducedMotion }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: '-60px' });
  const { Illustration, accentColor, accentLight } = config;

  return (
    <motion.div
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ type: 'spring', stiffness: 160, damping: 22, delay: index * 0.12 }}
      onHoverStart={() => !prefersReducedMotion && setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={prefersReducedMotion ? {} : {
        y: -6,
        rotateX: 1.5,
        rotateY: -1,
        boxShadow: '0 24px 48px rgba(0,0,0,0.10)',
      }}
      className="relative rounded-2xl bg-[#FAF8F5] border border-[#181818]/12 p-6 flex flex-col gap-5 shadow-sm cursor-default group overflow-hidden"
      style={{ transition: 'box-shadow 0.3s', transformPerspective: 1000 }}
    >
      {/* Subtle accent gradient on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        style={{ background: `radial-gradient(circle at 50% 0%, ${accentLight}CC 0%, transparent 70%)` }}
      />

      {/* Paper grain */}
      <div className="absolute inset-0 paper-grain opacity-30 pointer-events-none rounded-2xl" />

      {/* Eyebrow number */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          className="font-mono text-[10px] tracking-widest uppercase font-bold"
          style={{ color: accentColor }}
        >
          {String(index + 1).padStart(2, '0')} //
        </span>
        <span
          className="text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-full border"
          style={{ color: accentColor, borderColor: accentColor + '33', backgroundColor: accentColor + '11' }}
        >
          Area of interest
        </span>
      </div>

      {/* Illustration */}
      <div className="relative z-10">
        <Illustration isHovered={isHovered} inView={inView} />
      </div>

      {/* Text content */}
      <div className="relative z-10">
        <h3
          className="font-serif text-xl font-bold tracking-tight mb-1.5 transition-colors"
          style={{ color: isHovered ? accentColor : '#181818' }}
        >
          {interest.title}
        </h3>
        <p className="font-sans text-xs text-[#4A4A4A] leading-relaxed line-clamp-3">
          {interest.description}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────────
export function Interests() {
  const { interests } = portfolioData;
  const prefersReducedMotion = useReducedMotionPreference();

  // Pair interests with their visual config by archetype
  const pairedInterests = interests.map((interest) => ({
    interest,
    config: CARD_CONFIGS.find((c) => c.archetype === interest.archetype) || CARD_CONFIGS[0],
  }));

  return (
    <section id="interests" className="py-12 sm:py-16 relative border-t border-[#181818]/10 overflow-hidden">
      <div className="absolute inset-0 paper-grain opacity-25 pointer-events-none" />

      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="INTERESTS"
          title="Areas of Interest & Exploration"
          subtitle="I am interested in technology-driven domains where creativity, analytical thinking, and practical problem-solving come together."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {pairedInterests.map(({ interest, config }, index) => (
            <InterestCard
              key={interest.id}
              interest={interest}
              config={config}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}