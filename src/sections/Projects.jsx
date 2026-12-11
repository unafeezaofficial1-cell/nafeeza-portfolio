import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectModal } from '../components/ProjectModal';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

// Individual card with its own pointer-reactive 3D tilt
function ProjectCard({ project, offset, isActive, isVisible, onActivate, onOpen, prefersReducedMotion, pointerX, isGalleryHovered }) {
  const cardRef = useRef(null);
  const dragStarted = useRef(false);

  // Per-card motion values for micro-tilt (mouse relative to card centre)
  const cardMouseX = useMotionValue(0);
  const cardMouseY = useMotionValue(0);
  const springCfg = { stiffness: 120, damping: 18, mass: 0.6 };
  const smoothCardX = useSpring(cardMouseX, springCfg);
  const smoothCardY = useSpring(cardMouseY, springCfg);

  const cardTiltY = useTransform(smoothCardX, [-0.5, 0.5], [-8, 8]);
  const cardTiltX = useTransform(smoothCardY, [-0.5, 0.5], [5, -5]);

  // Gallery-level pointer-driven Y rotation
  // When gallery is hovered, cards rotate based on pointer position relative to their position
  // pointerX is 0→1 across gallery; cardCenterX is card's fraction position
  // Cards facing the pointer face forward; others tilt away
  const total = portfolioData.projects.length;
  const cardFraction = (offset + (total - 1) / 2) / (total - 1); // 0 → 1 across visible cards

  const pointerRotateY = useTransform(
    pointerX,
    (value) => (value - cardFraction) * -30
  );

  const twoProjectLayout = total === 2;
  const xOffset = offset * (typeof window !== 'undefined' && window.innerWidth < 768 ? 230 : 330);
  const zOffset = isActive ? 50 : twoProjectLayout ? -20 : -Math.abs(offset) * 100;
  const rotateZ = prefersReducedMotion || twoProjectLayout ? 0 : -offset * 1.5;
  const scale = isActive ? 1 : twoProjectLayout ? 0.92 : 0.88 - (Math.abs(offset) - 1) * 0.07;
  const cardOpacity = isActive ? 1 : twoProjectLayout ? 0.82 : Math.abs(offset) === 1 ? 0.75 : 0.32;
  const zIndex = 30 - Math.abs(offset) * 10;

  const handleCardMouseMove = useCallback((e) => {
    if (!isActive || prefersReducedMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardMouseX.set(x);
    cardMouseY.set(y);
  }, [isActive, prefersReducedMotion, cardMouseX, cardMouseY]);

  const handleCardMouseLeave = useCallback(() => {
    cardMouseX.set(0);
    cardMouseY.set(0);
  }, [cardMouseX, cardMouseY]);

  return (
    <motion.div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`${project.title}. ${isActive ? 'View project details' : 'Make active'}`}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.15}
      onPointerDown={() => {
        dragStarted.current = false;
      }}
      onDragStart={() => {
        dragStarted.current = true;
      }}
      onDragEnd={(e, info) => {
        if (info.offset.x < -50) onActivate('next');
        else if (info.offset.x > 50) onActivate('prev');
      }}
      onClick={() => {
        if (dragStarted.current) {
          dragStarted.current = false;
          return;
        }
        onActivate('jump', project.id);
        onOpen(project);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onActivate('jump', project.id);
          onOpen(project);
        }
      }}
      onMouseMove={handleCardMouseMove}
      onMouseLeave={handleCardMouseLeave}
      initial={false}
      animate={{
        x: xOffset,
        z: zOffset,
        rotateZ: rotateZ,
        scale: scale,
        opacity: cardOpacity,
      }}
      style={{
        position: 'absolute',
        zIndex: zIndex,
        transformStyle: 'preserve-3d',
        cursor: 'pointer',
        rotateX: isActive && !prefersReducedMotion ? cardTiltX : 0,
        rotateY: total === 2
          ? (isActive ? 0 : -offset * 8)
          : (isGalleryHovered && !prefersReducedMotion ? pointerRotateY : -offset * 24),
        touchAction: 'pan-y',
      }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 24,
        mass: 0.7,
      }}
      className="w-[290px] sm:w-[340px] md:w-[400px] rounded-2xl bg-[#FAF8F5] text-[#181818] border border-[#181818]/15 shadow-card-hanging p-5 sm:p-6 flex flex-col justify-between group"
    >
      {/* Paper grain */}
      <div className="absolute inset-0 paper-grain opacity-40 pointer-events-none rounded-2xl" />

      {/* Card top meta */}
      <div>
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#181818]/10 text-xs font-mono text-[#71717A]">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-[#1E3A8A] text-sm">{project.number} /</span>
            {project.year && <span className="uppercase tracking-widest text-[10px]">{project.year}</span>}
          </div>
          <span className="uppercase tracking-wider text-[9px] px-2 py-0.5 rounded bg-[#181818]/5 text-[#181818] font-semibold">
            {project.type || project.category.split('&')[0].trim()}
          </span>
        </div>

        {/* Image */}
        <div className="relative rounded-xl overflow-hidden border border-[#181818]/15 bg-[#EAE6DC] mb-4 shadow-sm aspect-[16/10] group-hover:border-[#181818]/30 transition-all duration-500">
          <ImageWithFallback
            src={project.image}
            alt={`${project.title}${project.subtitle ? ` — ${project.subtitle}` : ''}`}
            aspectRatio="aspect-[16/10]"
            category={project.category}
            imageFit={project.imageFit || 'cover'}
            className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {isActive && (
            <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#181818]/85 backdrop-blur-sm text-[#FAF8F5] text-[10px] font-mono flex items-center space-x-1.5 shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
              <Layers className="w-3 h-3 text-[#38BDF8]" />
              <span>Inspect Study</span>
            </div>
          )}
          {project.featured && (
            <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#FAF8F5]/90 backdrop-blur-sm border border-[#181818]/15 text-[8.5px] font-mono tracking-wider uppercase text-[#1E3A8A] font-bold flex items-center space-x-1">
              <Sparkles className="w-2.5 h-2.5 text-[#1E3A8A]" />
              <span>{project.cardBadge || 'FEATURED'}</span>
            </div>
          )}
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#181818] group-hover:text-[#1E3A8A] transition-colors leading-snug mb-2">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#1E3A8A] mb-2">
            {project.subtitle}
          </p>
        )}
        <p className="font-sans text-xs sm:text-sm text-[#4A4A4A] font-light leading-relaxed line-clamp-2 mb-3">
          {project.tagline || project.description}
        </p>
      </div>

      {/* Bottom tags + action */}
      <div className="pt-3 border-t border-[#181818]/10">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.technologies.slice(0, 3).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full bg-[#F5F3EE] text-[#181818] border border-[#181818]/10 text-[10px] font-mono"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-1.5 py-0.5 text-[#71717A] text-[10px] font-mono">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[#1E3A8A] font-bold uppercase tracking-wider text-[11px] flex items-center space-x-1">
            <span>{project.cardActionLabel || 'View Details'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="text-[#71717A] text-[10px]">
            {isActive ? 'CLICK TO EXPAND' : 'CLICK TO VIEW'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const { projects } = portfolioData;
  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id ?? null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();
  const galleryRef = useRef(null);

  // Gallery-level pointer tracking (0→1 across width)
  const rawPointerX = useMotionValue(0.5);
  const pointerX = useSpring(rawPointerX, { stiffness: 80, damping: 20, mass: 0.5 });

  const total = projects.length;
  const activeIndex = Math.max(0, projects.findIndex((project) => project.id === activeProjectId));

  const nextProject = useCallback(() => {
    setActiveProjectId((currentId) => {
      const currentIndex = projects.findIndex((project) => project.id === currentId);
      return projects[(currentIndex + 1 + total) % total]?.id ?? currentId;
    });
  }, [projects, total]);

  const prevProject = useCallback(() => {
    setActiveProjectId((currentId) => {
      const currentIndex = projects.findIndex((project) => project.id === currentId);
      return projects[(currentIndex - 1 + total) % total]?.id ?? currentId;
    });
  }, [projects, total]);

  const handleActivate = useCallback((action, id) => {
    if (action === 'next') nextProject();
    else if (action === 'prev') prevProject();
    else if (action === 'jump' && projects.some((project) => project.id === id)) setActiveProjectId(id);
  }, [nextProject, prevProject, projects]);

  // Auto-drift
  useEffect(() => {
    if (prefersReducedMotion || isPaused || selectedProject) return;
    const id = setInterval(nextProject, 6500);
    return () => clearInterval(id);
  }, [prefersReducedMotion, isPaused, selectedProject, nextProject]);

  const handleGalleryPointerMove = useCallback((e) => {
    const rect = galleryRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const pointerPosition = Math.max(0, Math.min(1, x));
    rawPointerX.set(pointerPosition);
  }, [rawPointerX]);

  const handleGalleryEnter = () => {
    setIsPaused(true);
    setIsGalleryHovered(true);
  };

  const handleGalleryLeave = () => {
    setIsPaused(false);
    setIsGalleryHovered(false);
    rawPointerX.set(0.5);
  };

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 relative border-t border-[#181818]/10 overflow-hidden bg-[#F5F3EE]"
    >
      <div className="absolute inset-0 paper-grain opacity-30 pointer-events-none" />

      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="PROJECTS"
          title="Projects & Technical Exploration"
          subtitle="Practical projects and prototypes exploring data analytics, machine learning, reporting, and technology-driven solutions."
        />

        {/* 3D Gallery Stage */}
        <div
          ref={galleryRef}
          tabIndex={0}
          aria-label="Featured project carousel. Use left and right arrow keys to navigate."
          onMouseEnter={handleGalleryEnter}
          onMouseLeave={handleGalleryLeave}
          onMouseMove={handleGalleryPointerMove}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              nextProject();
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault();
              prevProject();
            }
          }}
          className="relative w-full py-6 md:py-8 select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
        >
          <div className="relative h-[520px] sm:h-[540px] md:h-[560px] w-full flex items-center justify-center">
            {projects.map((project, i) => {
              let offset = i - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isActive = offset === 0;
              const isVisible = Math.abs(offset) <= 2;
              if (!isVisible) return null;

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  offset={offset}
                  isActive={isActive}
                  isVisible={isVisible}
                  onActivate={handleActivate}
                  onOpen={setSelectedProject}
                  prefersReducedMotion={prefersReducedMotion}
                  pointerX={pointerX}
                  isGalleryHovered={isGalleryHovered}
                />
              );
            })}
          </div>

          {/* Controls */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-xl mx-auto px-4">
            <button
              onClick={prevProject}
              className="p-3 rounded-full border border-[#181818]/15 bg-[#FAF8F5] text-[#181818] hover:bg-[#181818] hover:text-[#FAF8F5] transition-all shadow-sm flex items-center justify-center group"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
            </button>

            <div className="flex items-center space-x-2">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActiveProjectId(p.id)}
                  className={`transition-all duration-300 rounded-full ${
                    activeIndex === idx
                      ? 'w-8 h-2 bg-[#1E3A8A]'
                      : 'w-2 h-2 bg-[#181818]/20 hover:bg-[#181818]/40'
                  }`}
                  aria-label={`Go to project ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextProject}
              className="p-3 rounded-full border border-[#181818]/15 bg-[#FAF8F5] text-[#181818] hover:bg-[#181818] hover:text-[#FAF8F5] transition-all shadow-sm flex items-center justify-center group"
              aria-label="Next project"
            >
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="text-center mt-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#71717A]">
              HOVER TO EXPLORE • DRAG OR ARROW KEYS TO ROTATE • TOUCH SWIPE SUPPORTED
            </span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}