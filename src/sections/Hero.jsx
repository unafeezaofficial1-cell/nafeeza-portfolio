import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HangingIdCard } from '../components/HangingIdCard';
import { MagneticButton } from '../components/MagneticButton';

export function Hero() {
  const { personal, contact } = portfolioData;
  const sectionRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Staggered text variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen pt-28 pb-16 md:py-32 flex flex-col justify-center overflow-x-clip"
    >
      {/* Background Subtle Paper Texture & Watermark */}
      <div className="absolute inset-0 paper-grain opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 right-5 font-serif text-[18vw] leading-none text-[#181818]/[0.02] select-none pointer-events-none font-bold">
        {personal.firstName.toUpperCase()}
      </div>

      <div className="site-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Introduction & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Location & Status Tag */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 text-xs font-mono tracking-widest uppercase text-[#71717A] mb-6"
            >
              <MapPin className="w-3.5 h-3.5 text-[#1E3A8A]" />
              <span>{personal.location}</span>
              <span className="text-[#181818]/25">•</span>
              <span className="text-[#1E3A8A] font-semibold">{personal.availability}</span>
            </motion.div>

            {/* Editorial Greeting & Name */}
            <motion.div variants={itemVariants} className="space-y-1 mb-6">
              <span className="font-serif italic text-2xl sm:text-3xl text-[#4A4A4A] block">
                Hello, I'm
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-[#181818] leading-[1.05]">
                {personal.name}
              </h1>
              <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-[#1E3A8A] font-semibold pt-2">
                — {personal.role}
              </p>
            </motion.div>

            {/* Polished Tagline / Short Description */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-lg sm:text-xl text-[#3A3A3A] font-light leading-relaxed max-w-xl mb-4"
            >
              {personal.tagline}
            </motion.p>

            {/* Interactive Buttons (Magnetic Primary & Editorial Secondary) */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="px-8 py-4 bg-[#181818] text-[#FAF8F5] rounded text-xs tracking-widest uppercase font-medium shadow-paper hover:bg-[#1E3A8A] transition-all flex items-center space-x-2.5"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>

              <a
                href={contact.resumeUrl}
                download="Nafeeza_Kuwait_CV.pdf"
                className="px-6 py-4 bg-[#FAF8F5] text-[#181818] border border-[#181818]/25 rounded text-xs tracking-widest uppercase font-medium hover:bg-[#181818]/5 transition-all flex items-center space-x-2 shadow-sm"
              >
                <FileText className="w-4 h-4 text-[#1E3A8A]" />
                <span>Download Resume</span>
              </a>

              <MagneticButton
                onClick={() => scrollTo('skills')}
                className="px-6 py-4 bg-transparent text-[#71717A] hover:text-[#181818] rounded text-xs tracking-widest uppercase font-medium transition-all flex items-center space-x-2"
              >
                <span>Explore Skills</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </MagneticButton>
            </motion.div>

            {/* Social quick links */}
            <motion.div
              variants={itemVariants}
              className="pt-10 mt-10 border-t border-[#181818]/10 flex items-center space-x-8 text-xs font-mono uppercase tracking-wider text-[#71717A]"
            >
              {personal.linkedin && (
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#181818] transition-colors">
                  LinkedIn ↗
                </a>
              )}
              {personal.github && (
                <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#181818] transition-colors">
                  GitHub ↗
                </a>
              )}
              <a
                href={`mailto:${personal.email}`}
                className="hover:text-[#181818] transition-colors"
              >
                {personal.email}
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Suspended Hanging Identity Card */}
          <div className="lg:col-span-5 flex justify-center items-start pt-6 lg:pt-0">
            <HangingIdCard travelTargetRef={sectionRef} />
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="hidden md:flex absolute bottom-8 left-12 items-center space-x-3 text-xs font-mono text-[#71717A] select-none"
      >
        <div className="w-6 h-10 rounded-full border border-[#181818]/20 flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A]"
          />
        </div>
        <span className="tracking-widest uppercase text-[10px]">SCROLL TO EXPLORE</span>
      </motion.div>
    </section>
  );
}
