import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Sparkles, Terminal, Info } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Skills() {
  const { skillsData } = portfolioData;
  const [activeCategory, setActiveCategory] = useState(skillsData.categories[0].id);
  const [hoveredSkill, setHoveredSkill] = useState(skillsData.categories[0].skills[0]);

  const currentCategory = skillsData.categories.find((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-16 md:py-20 relative border-t border-[#181818]/10 overflow-hidden">
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow={skillsData.eyebrow}
          title={skillsData.heading}
          subtitle="An interactive inspection matrix of technical capabilities, animation physics, and engineering proficiencies."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {skillsData.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setHoveredSkill(cat.skills[0]);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#181818] text-[#FAF8F5] shadow-sm'
                  : 'bg-[#FAF8F5] text-[#71717A] border border-[#181818]/15 hover:border-[#181818]/30 hover:text-[#181818]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Interactive Dual-Panel Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Interactive Skills List */}
          <div className="lg:col-span-7 bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-[#181818]/15 shadow-paper">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#181818]/10 text-xs font-mono text-[#71717A]">
              <span>CATEGORY: {currentCategory?.name.toUpperCase()}</span>
              <span>{currentCategory?.skills.length} SPECIALIZATIONS</span>
            </div>

            <p className="font-sans text-sm text-[#4A4A4A] mb-8 font-light">
              {currentCategory?.description}
            </p>

            <div className="space-y-3">
              {currentCategory?.skills.map((skill, index) => {
                const isSelected = hoveredSkill?.name === skill.name;
                return (
                  <motion.div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onClick={() => setHoveredSkill(skill)}
                    className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#181818] text-[#FAF8F5] border-[#181818] shadow-md translate-x-1'
                        : 'bg-[#F5F3EE] text-[#181818] border-[#181818]/10 hover:border-[#181818]/30 hover:bg-[#EAE6DC]'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-sky-400' : 'bg-[#1E3A8A]'}`} />
                      <span className="font-sans text-base font-medium">
                        {skill.name}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span
                        className={`font-mono text-xs uppercase px-2 py-0.5 rounded ${
                          isSelected
                            ? 'bg-white/10 text-white'
                            : 'bg-[#181818]/5 text-[#71717A]'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Live Skill Inspection Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-[#181818] text-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 font-mono text-xs text-zinc-400">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-sky-400" />
                  <span>SKILL TELEMETRY INSPECTOR</span>
                </div>
                <span className="text-emerald-400">ACTIVE</span>
              </div>

              <AnimatePresence mode="wait">
                {hoveredSkill && (
                  <motion.div
                    key={hoveredSkill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="font-mono text-xs text-sky-400 tracking-wider uppercase block mb-1">
                        PROFICIENCY: {hoveredSkill.level}
                      </span>
                      <h4 className="font-serif text-3xl font-medium tracking-tight text-white">
                        {hoveredSkill.name}
                      </h4>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
                        <Info className="w-3.5 h-3.5 text-sky-400" />
                        <span>PRACTICAL IMPLEMENTATION</span>
                      </div>
                      <p className="text-sm font-sans text-zinc-300 font-light leading-relaxed">
                        {hoveredSkill.note}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>ENGINEERING STANDARD</span>
                      <span className="text-white">CURRENT SELECTION</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
