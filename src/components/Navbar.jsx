import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 30);
        const activationLine = window.scrollY + 110;
        const visibleSections = portfolioData.navigation
          .map(({ id }) => document.getElementById(id))
          .filter(Boolean);
        const isAtPageEnd =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const current = isAtPageEnd
          ? visibleSections[visibleSections.length - 1]?.id || 'hero'
          : visibleSections.reduce((active, section) => {
              return section.getBoundingClientRect().top + window.scrollY <= activationLine
                ? section.id
                : active;
            }, visibleSections[0]?.id || 'hero');
        setActiveSection(current);
        frame = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      setActiveSection(id);
      window.requestAnimationFrame(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F3EE]/95 backdrop-blur-md border-b border-[#181818]/10 py-2.5 shadow-sm'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="site-container flex items-center justify-between">

        {/* Wordmark */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
          className="group flex items-center space-x-2 cursor-pointer shrink-0"
        >
          <div className="w-7 h-7 rounded bg-[#181818] flex items-center justify-center text-[#FAF8F5] font-serif font-bold text-xs group-hover:bg-[#1E3A8A] transition-colors">
            N
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif tracking-tight text-sm font-bold text-[#181818] group-hover:text-[#1E3A8A] transition-colors">
              NAFEEZA U
            </span>
            <span className="font-mono text-[8px] tracking-[0.18em] uppercase text-[#52525B] mt-0.5">
              DATA ANALYST
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-5">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative font-sans text-[11px] tracking-wider uppercase transition-colors py-1 group ${
                  isActive ? 'text-[#181818] font-bold' : 'text-[#52525B] hover:text-[#181818]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#1E3A8A]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {!isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-[#181818]/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('contact')}
            className="flex items-center space-x-1 px-3 py-1.5 bg-[#181818] text-[#FAF8F5] rounded text-[11px] tracking-widest uppercase font-semibold hover:bg-[#1E3A8A] transition-colors group"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden min-h-11 min-w-11 p-2 rounded text-[#181818] hover:bg-[#EAE6DC] transition-colors flex items-center justify-center"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#F5F3EE] border-b border-[#181818]/10 px-5 py-5 overflow-hidden"
          >
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2 pb-3 mb-1 border-b border-[#181818]/10 text-[11px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[#181818]">{portfolioData.personal.availability}</span>
              </div>

              {portfolioData.navigation.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => scrollTo(item.id)}
                  className={`text-left font-serif text-base py-1 transition-colors flex items-center justify-between ${
                    activeSection === item.id
                      ? 'text-[#1E3A8A] font-bold'
                      : 'text-[#181818] hover:text-[#1E3A8A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A]" />
                  )}
                </motion.button>
              ))}

              <div className="pt-3 border-t border-[#181818]/10">
                <button
                  onClick={() => scrollTo('contact')}
                  className="w-full py-2.5 bg-[#181818] text-[#FAF8F5] rounded text-[11px] tracking-widest uppercase font-semibold flex items-center justify-center space-x-2 hover:bg-[#1E3A8A] transition-colors"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}