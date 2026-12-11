import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, Cloud, Code2, Layers, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

const artworkStyles = {
  cloud: { label: 'Cloud infrastructure', accent: '#55DFFF', Icon: Cloud },
  python: { label: 'Python development', accent: '#3F8C87', Icon: Code2 },
  web: { label: 'Full stack development', accent: '#31887A', Icon: Layers },
  copilot: { label: 'AI-assisted development', accent: '#A88BFF', Icon: Sparkles },
  recognition: { label: 'Professional recognition', accent: '#B88636', Icon: Award },
  award: { label: 'Initiative & achievement', accent: '#D5B66E', Icon: Sparkles },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function CertificateArtwork({ certificate }) {
  const artwork = artworkStyles[certificate.artwork] || artworkStyles.recognition;
  const Icon = artwork.Icon;

  return (
    <div
      role="img"
      aria-label={`${artwork.label} visual preview, not the original certificate`}
      className="relative flex aspect-[8/5] items-center justify-center overflow-hidden bg-[#EAE6DC]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8F5EE] via-[#EAE6DC] to-[#D9E1E9]" />
      <div
        className="absolute -right-10 -top-14 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: artwork.accent }}
      />
      <div className="relative flex flex-col items-center gap-3 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#181818]/10 bg-white/70 shadow-sm">
          <Icon className="h-7 w-7" style={{ color: artwork.accent }} strokeWidth={1.5} />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#52525B]">
          Preview artwork unavailable
        </span>
      </div>
      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#181818]/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white backdrop-blur-sm">
        Not the certificate
      </span>
    </div>
  );
}

function CertificateCard({ certificate, index, onSelect, prefersReducedMotion }) {
  const hasOriginal = Boolean(certificate.file || certificate.originalImage);
  const artwork = artworkStyles[certificate.artwork] || artworkStyles.recognition;
  const previewAlt = `${artwork.label} visual preview, not the original certificate`;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(certificate)}
      variants={cardVariants}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.2, 0.75, 0.25, 1] }}
      whileHover={prefersReducedMotion ? undefined : {
        y: -4,
        boxShadow: '0 18px 34px rgba(24,24,24,0.12)',
      }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#181818]/10 bg-[#FAF8F5] text-left shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#1E3A8A]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
      style={{ transformPerspective: 1100, transformStyle: 'preserve-3d' }}
      aria-label={`${hasOriginal ? 'Open original' : 'View details for'} ${certificate.title}`}
    >
      <div className="relative aspect-[8/5] w-full shrink-0 overflow-hidden bg-[#EAE6DC]">
        {certificate.preview ? (
          <img
            src={certificate.preview}
            alt={previewAlt}
            loading={index < 4 ? 'eager' : 'lazy'}
            decoding="async"
            className={`h-full w-full object-cover ${
              prefersReducedMotion ? '' : 'transition-transform duration-400 ease-out group-hover:scale-[1.035]'
            }`}
            onError={(event) => {
              event.currentTarget.hidden = true;
              event.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        <div className={certificate.preview ? 'hidden' : ''}>
          <CertificateArtwork certificate={certificate} />
        </div>
        <span className={`absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#FAF8F5]/90 text-[#1E3A8A] shadow-sm sm:bottom-4 sm:right-4 ${
          prefersReducedMotion ? '' : 'transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
        }`}>
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#1E3A8A]">
          {certificate.category || artwork.label}
        </p>
        <h3 className="mt-2 min-h-[3rem] font-serif text-base font-medium leading-snug text-[#181818] transition-colors group-hover:text-[#1E3A8A] sm:text-lg">
            {certificate.title}
        </h3>
        <p className="mt-1 min-h-5 text-xs leading-relaxed text-[#71717A]">
          {certificate.issuer || certificate.year || certificate.category || 'Certificate'}
        </p>
        <span className={`mt-auto inline-flex w-fit items-center rounded-full border px-3 py-1.5 font-mono text-[8px] uppercase tracking-wider ${
          hasOriginal
            ? 'border-[#1E3A8A]/20 text-[#1E3A8A]'
            : 'border-[#181818]/15 text-[#71717A]'
        }`}>
          {hasOriginal ? 'Preview' : 'Details'}
        </span>
      </div>
    </motion.button>
  );
}

export function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const closeButtonRef = useRef(null);
  const previousOverflow = useRef('');
  const { certificates } = portfolioData;
  const prefersReducedMotion = useReducedMotionPreference();

  const closePreview = () => {
    document.body.style.overflow = previousOverflow.current;
    setSelectedCertificate(null);
  };

  useEffect(() => {
    if (!selectedCertificate) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closePreview();
    };

    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus({ preventScroll: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow.current;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCertificate]);

  return (
    <section id="certificates" className="relative border-t border-[#181818]/10 py-10 sm:py-12">
      <div className="site-container relative z-10">
        <SectionHeading
          title="Certificates & Recognition"
          subtitle="Explore my learning and recognition. Gallery artwork is illustrative; available original documents open in the preview."
        />

        <motion.div
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: prefersReducedMotion ? 0 : 0.075,
                delayChildren: prefersReducedMotion ? 0 : 0.04,
              },
            },
          }}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mx-auto grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:auto-rows-fr xl:gap-6"
        >
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
              onSelect={setSelectedCertificate}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            key={selectedCertificate.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
          >
            <motion.button
              type="button"
              aria-label="Close certificate preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={closePreview}
              className="absolute inset-0 bg-[#181818]/75 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-preview-title"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.2, 0.75, 0.25, 1] }}
              className="relative z-10 max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl border border-white/10 bg-[#FAF8F5] p-4 shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#1E3A8A]">
                    Original certificate preview
                  </p>
                  <h3 id="certificate-preview-title" className="font-serif text-2xl text-[#181818] sm:text-3xl">
                    {selectedCertificate.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#71717A]">
                    {[selectedCertificate.issuer, selectedCertificate.category].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePreview}
                  aria-label="Close preview"
                  className="shrink-0 rounded-full p-2 text-[#181818] transition-colors hover:bg-[#EAE6DC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <CertificatePreview
                key={selectedCertificate.title}
                image={selectedCertificate.originalImage}
                file={selectedCertificate.file}
                title={selectedCertificate.title}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CertificatePreview({ image, file, title }) {
  const [imageAvailable, setImageAvailable] = useState(Boolean(image));
  const [fileStatus, setFileStatus] = useState(file ? 'checking' : 'missing');

  useEffect(() => {
    if (!file) return undefined;
    const controller = new AbortController();
    setFileStatus('checking');

    fetch(file, { method: 'HEAD', signal: controller.signal })
      .then((response) => setFileStatus(response.ok ? 'available' : 'missing'))
      .catch((error) => {
        if (error.name !== 'AbortError') setFileStatus('error');
      });

    return () => controller.abort();
  }, [file]);

  if (imageAvailable) {
    return (
      <img
        src={image}
        alt={title}
        className="block max-h-[72vh] w-full rounded-xl bg-[#EAE6DC] object-contain"
        onError={() => setImageAvailable(false)}
      />
    );
  }

  if (fileStatus === 'checking') {
    return (
      <div className="flex min-h-64 items-center justify-center rounded-xl border border-[#181818]/10 bg-[#F0EDE6] p-8 text-center sm:min-h-80">
        <p className="font-mono text-xs uppercase tracking-wider text-[#71717A]">Checking for original document…</p>
      </div>
    );
  }

  if (file && fileStatus === 'available') {
    return (
      <iframe
        src={`${file}#toolbar=0&navpanes=0`}
        title={`${title} original document`}
        className="block h-[64vh] min-h-[300px] w-full rounded-xl border border-[#181818]/10 bg-white sm:h-[72vh] sm:min-h-[360px]"
      />
    );
  }

  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-[#181818]/15 bg-[#F0EDE6]/70 p-8 text-center sm:min-h-80">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#1E3A8A]/20 bg-white/70 text-[#1E3A8A]">
        <Award className="h-5 w-5" strokeWidth={1.5} />
      </div>
      <p className="max-w-sm font-serif text-xl text-[#181818]">
        {fileStatus === 'error'
          ? 'The original certificate could not be loaded.'
          : 'Original certificate will be added soon.'}
      </p>
      {fileStatus === 'error' && (
        <p className="mt-2 text-sm text-[#71717A]">Please check the document path and try again.</p>
      )}
    </div>
  );
}
