import React, { useState, useEffect } from 'react';
import { ArrowUp, Clock, Globe2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format Indian Standard Time
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTimeString(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { personal, footer } = portfolioData;

  return (
    <footer className="relative bg-[#FAF8F5] border-t border-[#181818]/15 pt-16 pb-12 text-[#181818] overflow-hidden">
      <div className="absolute inset-0 paper-grain opacity-40 pointer-events-none" />

      <div className="site-container relative z-10">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#181818]/10 items-start">
          {/* Identity & Bio */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="font-serif text-2xl font-bold tracking-tight text-[#181818]">
              {personal.name}
            </h4>
            <p className="font-sans text-sm text-[#4A4A4A] max-w-sm leading-relaxed">
              {footer.curatedBy}
            </p>
            <p className="font-mono text-xs text-[#71717A] max-w-sm leading-normal">
              {footer.colophon}
            </p>
          </div>

          {/* Live Telemetry / Local Time */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs tracking-widest uppercase text-[#71717A] block">
              LOCATION & TELEMETRY
            </span>
            <div className="flex items-center space-x-2 text-sm text-[#181818] font-mono">
              <Globe2 className="w-4 h-4 text-[#1E3A8A]" />
              <span>{personal.location} ({personal.coordinates})</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-[#181818] font-mono">
              <Clock className="w-4 h-4 text-[#1E3A8A]" />
              <span>IST (UTC +5:30): <strong className="font-semibold">{timeString || 'Loading...'}</strong></span>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{footer.statusText}</span>
            </div>
          </div>

          {/* Back to top & Navigation */}
          <div className="md:col-span-3 flex md:flex-col justify-between md:items-end items-center h-full">
            <button
              onClick={scrollToTop}
              className="group inline-flex items-center space-x-2 px-4 py-2.5 rounded-full border border-[#181818]/15 bg-[#F5F3EE] hover:bg-[#181818] hover:text-[#FAF8F5] transition-all text-xs font-mono tracking-wider uppercase shadow-sm"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
            </button>

            <span className="font-mono text-xs text-[#71717A] mt-4">
              © {footer.copyrightYear} {personal.firstName} {personal.lastName}. All Rights Reserved.
            </span>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#71717A] gap-4">
          <div className="flex items-center space-x-6">
            <span>RESILIENT ARCHITECTURE</span>
            <span>•</span>
            <span>WCAG AAA PARITY</span>
            <span>•</span>
            <span>ZERO CLUTTER</span>
          </div>
          <span className="tracking-widest">
            EDITION 2026 // RELEASE 4.2
          </span>
        </div>
      </div>
    </footer>
  );
}
