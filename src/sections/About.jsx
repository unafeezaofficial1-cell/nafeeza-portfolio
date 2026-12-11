import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Code2,
  GraduationCap,
  Globe,
  LineChart,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

const highlightIcons = [
  GraduationCap,
  BarChart3,
  Code2,
  LineChart,
  Briefcase,
  Globe,
];

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-12 sm:py-16 relative border-t border-[#181818]/10 overflow-hidden">
      <div className="site-container relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div
            id="about-photo-target"
            aria-hidden="true"
            className="lg:col-span-5 min-h-[680px] sm:min-h-[720px] lg:min-h-[760px] pointer-events-none"
          />

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={about.eyebrow}
              title={about.heading}
              subtitle={about.introduction}
              className="mb-6 sm:mb-8"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="font-sans text-base sm:text-lg text-[#3A3A3A] font-light leading-relaxed"
            >
              {about.biography}
            </motion.p>

            <div className="mt-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] mb-3">
                Core technical skills
              </p>
              <div className="flex flex-wrap gap-2">
                {about.coreSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full border border-[#181818]/15 bg-[#FAF8F5] text-xs sm:text-sm text-[#181818]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#181818]/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] mb-3">
                Professional highlights
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {about.highlights.map((highlight, index) => {
                  const Icon = highlightIcons[index % highlightIcons.length];
                  return (
                    <motion.div
                      key={highlight}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.4, delay: index * 0.06 }}
                      className="flex items-center gap-2.5 rounded-lg border border-[#181818]/10 bg-[#FAF8F5]/80 px-3 py-2.5"
                    >
                      <Icon className="w-4 h-4 shrink-0 text-[#1E3A8A]" aria-hidden="true" />
                      <span className="text-xs sm:text-sm leading-snug text-[#3A3A3A]">{highlight}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
