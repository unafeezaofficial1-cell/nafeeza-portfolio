import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Award,
  MapPin,
  CheckCircle2,
  Calendar,
  Languages,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Experience() {
  const { experience, education, awards, languages } = portfolioData;

  return (
    <section id="experience" className="py-16 md:py-20 relative border-t border-[#181818]/10 overflow-hidden">
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="03 // CAREER & CREDENTIALS"
          title="Professional Experience & Academic Journey"
          subtitle="Regulatory reporting at Tata Consultancy Services, advanced computer applications studies, and recognized achievements."
        />

        {/* 1. Primary Enterprise Experience */}
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#71717A] block mb-8">
            ENTERPRISE EXPERIENCE
          </span>

          <div className="relative border-l border-[#181818]/15 ml-4 md:ml-8 pl-6 md:pl-12 space-y-12">
            {experience.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7 }}
                className="relative group"
              >
                {/* Timeline Node Indicator on spine */}
                <div className="absolute -left-[31px] md:-left-[55px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#FAF8F5] border-2 border-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:scale-125 transition-all duration-300" />

                {/* Timeline Card */}
                <div className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-[#181818]/10 shadow-paper space-y-6">
                  {/* Header row: Dates, Role, Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#181818]/10 gap-3">
                    <div>
                      <span className="font-mono text-xs text-[#1E3A8A] font-bold tracking-wider uppercase">
                        {item.period}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818] tracking-tight mt-0.5">
                        {item.role}
                      </h3>
                      <p className="font-sans text-base text-[#4A4A4A] font-medium">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 text-xs font-mono text-[#71717A]">
                      <MapPin className="w-3.5 h-3.5 text-[#1E3A8A]" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="font-sans text-sm sm:text-base text-[#3A3A3A] font-light leading-relaxed">
                    {item.description}
                  </p>

                  {/* Exact Resume Responsibilities */}
                  <div className="space-y-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#71717A] block">
                      CORE RESPONSIBILITIES:
                    </span>
                    <ul className="space-y-2.5">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#2D2D2D]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="pt-4 border-t border-[#181818]/10 flex flex-wrap gap-2">
                    {item.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-[#F5F3EE] text-[#181818] border border-[#181818]/10 rounded-full font-mono text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Education & Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Education */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2 pb-2 border-b border-[#181818]/10">
              <GraduationCap className="w-4 h-4 text-[#1E3A8A]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#71717A] font-semibold">
                ACADEMIC BACKGROUND
              </span>
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-xl bg-[#FAF8F5] border border-[#181818]/10 shadow-sm space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-serif text-lg font-bold text-[#181818]">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A] font-bold self-start sm:self-auto">
                      {edu.score}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-[#4A4A4A]">
                    {edu.institution}
                  </p>
                  <div className="flex items-center space-x-3 pt-1 text-[11px] font-mono text-[#71717A]">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-[#1E3A8A]" />
                      <span>{edu.period}</span>
                    </span>
                    <span>•</span>
                    <span>{edu.status}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="lg:col-span-5 space-y-6">
            <div className="pt-4">
              <div className="flex items-center space-x-2 pb-2 mb-3 border-b border-[#181818]/10">
                <Languages className="w-4 h-4 text-[#1E3A8A]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#71717A] font-semibold">
                  LANGUAGES
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-[#FAF8F5] text-[#181818] border border-[#181818]/10 rounded-full font-mono text-xs"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Awards & Appreciation Section */}
        <div className="pt-8 border-t border-[#181818]/10">
          <div className="flex items-center space-x-2 mb-8">
            <Award className="w-4 h-4 text-[#1E3A8A]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#71717A] font-semibold">
              AWARDS & APPRECIATION (TCS)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 rounded-xl bg-[#FAF8F5] border border-[#181818]/10 shadow-sm space-y-3"
              >
                <div className="w-8 h-8 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] flex items-center justify-center font-mono text-xs font-bold">
                  ★
                </div>
                <h4 className="font-serif text-lg font-bold text-[#181818]">
                  {award.title}
                </h4>
                <p className="font-mono text-[11px] text-[#1E3A8A] font-semibold">
                  {award.organization}
                </p>
                <p className="font-sans text-xs text-[#4A4A4A] leading-relaxed font-light">
                  {award.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
