import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

export function ProjectModal({ project, isOpen, onClose }) {
  const [evidenceIndex, setEvidenceIndex] = useState(0);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    setEvidenceIndex(0);
  }, [project?.id]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#181818]/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto overflow-x-hidden bg-[#FAF8F5] text-[#181818] rounded-xl border border-[#181818]/15 shadow-2xl p-5 sm:p-8 md:p-10 z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full border border-[#181818]/15 hover:bg-[#181818] hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Metadata */}
            <div className="flex items-center space-x-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#1E3A8A] font-semibold">
                PROJECT {project.number}{project.year ? ` // ${project.year}` : ''}
              </span>
              <span className="text-[#181818]/20">•</span>
              <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                {project.detailCategory || project.category || project.type}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-4 text-[#181818]">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-[#1E3A8A] mb-3">
                {project.subtitle}
              </p>
            )}

            {/* Tagline */}
            <p className="font-sans text-base sm:text-lg text-[#4A4A4A] font-light leading-relaxed mb-6">
              {project.overview || project.tagline}
            </p>

            {project.caseStudy?.featureBlocks?.length > 0 ? (
              <div className="space-y-7">
                <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.8fr)] gap-6 lg:gap-8">
                  <ProjectEvidence
                    images={project.evidenceImages}
                    title={project.title}
                    activeIndex={evidenceIndex}
                    onChange={setEvidenceIndex}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                  <div className="min-w-0 space-y-5">
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-2">
                        PROJECT CONTEXT
                      </h4>
                      <p className="text-sm text-[#2D2D2D] leading-relaxed">
                        {project.caseStudy?.challenge || project.description}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-2">
                        TECHNICAL APPROACH
                      </h4>
                      <p className="text-sm text-[#2D2D2D] leading-relaxed">
                        {project.caseStudy?.solution || project.description}
                      </p>
                    </div>
                    {project.caseStudy?.safetyNote && (
                      <p className="rounded-lg border border-[#1E3A8A]/15 bg-[#1E3A8A]/5 p-3 text-xs leading-relaxed text-[#334155]">
                        {project.caseStudy.safetyNote}
                      </p>
                    )}
                  </div>
                </div>

                <section aria-label="Project features">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                    KEY FEATURES
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {project.caseStudy.featureBlocks.map((feature) => (
                      <article key={feature.title} className="rounded-lg border border-[#181818]/10 bg-white/70 p-4">
                        <h5 className="font-serif text-base text-[#1E3A8A] mb-1">{feature.title}</h5>
                        <p className="text-xs leading-relaxed text-[#4A4A4A]">{feature.description}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                    TECHNOLOGY STACK
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 bg-[#181818]/5 text-[#181818] border border-[#181818]/10 rounded-full font-mono text-[11px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : project.id === 'garmentiq' ? (
              <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.8fr)] gap-6 lg:gap-8">
                <ProjectEvidence
                  images={project.evidenceImages}
                  title={project.title}
                  activeIndex={evidenceIndex}
                  onChange={setEvidenceIndex}
                  prefersReducedMotion={prefersReducedMotion}
                />
                <div className="min-w-0 space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-2">
                        PROJECT CONTEXT
                      </h4>
                      <p className="text-sm text-[#2D2D2D] leading-relaxed">
                        {project.caseStudy?.challenge || project.description}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-2">
                        APPROACH
                      </h4>
                      <p className="text-sm text-[#2D2D2D] leading-relaxed">
                        {project.caseStudy?.solution || project.description}
                      </p>
                    </div>
                  </div>

                  {project.caseStudy?.deliverables && (
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                        IMPLEMENTATION
                      </h4>
                      <ul className="space-y-2">
                        {project.caseStudy.deliverables.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-[#181818]">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                      TECHNOLOGY STACK
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="px-2.5 py-1 bg-[#181818]/5 text-[#181818] border border-[#181818]/10 rounded-full font-mono text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="rounded-lg overflow-hidden border border-[#181818]/15 mb-8 shadow-sm">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    aspectRatio="aspect-[16/9]"
                    category={project.category}
                  />
                </div>

                {project.evidenceImages?.length > 0 && (
                  <ProjectEvidence
                    images={project.evidenceImages}
                    title={project.title}
                    activeIndex={evidenceIndex}
                    onChange={setEvidenceIndex}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                )}

                {project.metrics && (
                  <div className="p-4 rounded bg-[#EAE6DC]/60 border border-[#181818]/10 mb-8 font-mono text-xs text-[#1E3A8A] flex flex-wrap items-center justify-between gap-2">
                    <span>PROJECT NOTES:</span>
                    <span className="font-semibold">{project.metrics}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-[#181818]/10">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                      01 // PROJECT CONTEXT
                    </h4>
                    <p className="text-sm sm:text-base text-[#2D2D2D] leading-relaxed">
                      {project.caseStudy?.challenge || project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                      02 // APPROACH
                    </h4>
                    <p className="text-sm sm:text-base text-[#2D2D2D] leading-relaxed">
                      {project.caseStudy?.solution || project.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {project.caseStudy?.deliverables && (
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                        IMPLEMENTATION
                      </h4>
                      <ul className="space-y-2">
                        {project.caseStudy.deliverables.map((item, index) => (
                          <li key={index} className="flex items-center space-x-2 text-sm text-[#181818]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#71717A] mb-3">
                      TECHNOLOGY STACK
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-[#181818]/5 text-[#181818] border border-[#181818]/10 rounded-full font-mono text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#181818]/10">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-[#181818] text-[#FAF8F5] rounded text-xs tracking-wider uppercase font-medium hover:bg-[#1E3A8A] transition-colors"
                >
                  <span>Launch Live Experience</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-transparent text-[#181818] border border-[#181818]/25 rounded text-xs tracking-wider uppercase font-medium hover:bg-[#181818]/5 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Inspect Source</span>
                </a>
              )}

              <button
                onClick={onClose}
                className="ml-auto text-xs font-mono uppercase tracking-wider text-[#71717A] hover:text-[#181818] transition-colors"
              >
                Close Project Details
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ProjectEvidence({ images, title, activeIndex, onChange, prefersReducedMotion }) {
  const [imageAvailable, setImageAvailable] = useState(true);
  const [direction, setDirection] = useState(0);
  const pointerStart = React.useRef(null);
  const frameRef = React.useRef(null);
  const wheelDelta = React.useRef(0);
  const wheelResetTimeout = React.useRef(null);
  const activeImage = images[activeIndex];

  useEffect(() => {
    setImageAvailable(true);
  }, [activeImage]);

  const step = (stepDirection) => {
    setDirection(stepDirection);
    onChange((index) => (index + stepDirection + images.length) % images.length);
  };

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;

    const handleWheel = (event) => {
      const horizontalDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.shiftKey
          ? event.deltaY
          : 0;
      if (!horizontalDelta) return;

      event.preventDefault();
      wheelDelta.current += horizontalDelta;
      window.clearTimeout(wheelResetTimeout.current);
      wheelResetTimeout.current = window.setTimeout(() => {
        wheelDelta.current = 0;
      }, 140);
      if (Math.abs(wheelDelta.current) < 40) return;

      const stepDirection = wheelDelta.current > 0 ? 1 : -1;
      wheelDelta.current = 0;
      step(stepDirection);
    };

    frame.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      frame.removeEventListener('wheel', handleWheel);
      window.clearTimeout(wheelResetTimeout.current);
    };
  }, [images.length, onChange]);

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (!pointerStart.current) return;
    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    pointerStart.current = null;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      step(deltaX < 0 ? 1 : -1);
    }
  };

  return (
    <section className="min-w-0 rounded-xl border border-[#181818]/10 bg-[#F5F3EE] p-3 sm:p-4" aria-label="Project screenshot gallery">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h4 className="font-serif text-lg text-[#181818]">Project screenshots</h4>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </p>
        </div>
        {images.length > 1 && (
          <div className="flex gap-2">
            <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className="min-h-11 min-w-11 rounded-full border border-[#181818]/15 bg-[#FAF8F5] hover:bg-white transition-colors">
              <ChevronLeft className="w-5 h-5 mx-auto" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className="min-h-11 min-w-11 rounded-full border border-[#181818]/15 bg-[#FAF8F5] hover:bg-white transition-colors">
              <ChevronRight className="w-5 h-5 mx-auto" />
            </button>
          </div>
        )}
      </div>
      <div
        ref={frameRef}
        className="relative flex aspect-[16/9] max-h-[52vh] min-h-40 w-full touch-pan-y items-center justify-center overflow-hidden rounded-lg border border-[#181818]/10 bg-[#E7EBF0] sm:min-h-52"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStart.current = null; }}
        aria-label="Swipe or use horizontal scrolling to browse screenshots"
      >
        {imageAvailable ? (
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`${title} screenshot ${activeIndex + 1}`}
            loading="eager"
            decoding="async"
            draggable="false"
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : direction * 36, scale: prefersReducedMotion ? 1 : 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full select-none object-contain"
            onError={() => setImageAvailable(false)}
          />
        ) : (
          <motion.div
            key={`missing-${activeImage}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex min-h-48 items-center justify-center p-6 text-center font-mono text-xs text-[#71717A]"
          >
            Screenshot unavailable. Check the configured asset path.
          </motion.div>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2" aria-label="Choose screenshot">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => {
                if (index !== activeIndex) {
                  setDirection(index > activeIndex ? 1 : -1);
                  onChange(index);
                }
              }}
              aria-label={`Show screenshot ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-7 bg-[#1E3A8A]' : 'w-2 bg-[#181818]/25 hover:bg-[#181818]/50'}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
