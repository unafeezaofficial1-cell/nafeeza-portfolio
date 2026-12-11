import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Sparkles, Layers } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export function ProjectCard({ project, index, onSelect }) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 md:py-16 border-b border-[#181818]/10 last:border-b-0`}
    >
      {/* Visual Image Column */}
      <div
        className={`lg:col-span-7 ${
          isEven ? 'lg:order-1' : 'lg:order-2'
        } cursor-pointer`}
        onClick={() => onSelect(project)}
      >
        <div className="relative rounded-xl overflow-hidden border border-[#181818]/15 bg-[#EAE6DC] shadow-paper transition-all duration-500 group-hover:shadow-paper-lg group-hover:border-[#181818]/30">
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            aspectRatio="aspect-[16/10]"
            category={project.category}
            className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Interactive Inspection Pill Overlay */}
          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-[#181818]/80 backdrop-blur-md text-[#FAF8F5] text-xs font-mono flex items-center space-x-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Click to expand case study</span>
          </div>

          {/* Featured Ribbon */}
          {project.featured && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded bg-[#FAF8F5]/90 backdrop-blur-md border border-[#181818]/15 text-[10px] font-mono tracking-widest uppercase text-[#1E3A8A] font-bold flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-[#1E3A8A]" />
              <span>FEATURED PROJECT</span>
            </div>
          )}
        </div>
      </div>

      {/* Editorial Content Column */}
      <div
        className={`lg:col-span-5 ${
          isEven ? 'lg:order-2' : 'lg:order-1'
        } flex flex-col justify-center space-y-4`}
      >
        {/* Project Number & Meta */}
        <div className="flex items-center space-x-3 text-xs font-mono text-[#71717A]">
          <span className="text-[#1E3A8A] font-bold tracking-widest text-sm">
            {project.number} /
          </span>
          <span className="tracking-widest uppercase">{project.category}</span>
          <span>•</span>
          <span>{project.year}</span>
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelect(project)}
          className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-[#181818] group-hover:text-[#1E3A8A] transition-colors cursor-pointer"
        >
          {project.title}
        </h3>

        {/* Short description */}
        <p className="text-sm sm:text-base text-[#4A4A4A] font-sans font-light leading-relaxed">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-2.5 py-1 bg-[#FAF8F5] text-[#181818] border border-[#181818]/10 rounded-full font-mono text-[11px]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-1 text-[#71717A] font-mono text-[11px]">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>

        {/* Action Link row */}
        <div className="pt-4 flex items-center space-x-6">
          <button
            onClick={() => onSelect(project)}
            className="group/btn inline-flex items-center space-x-2 text-xs font-mono tracking-widest uppercase text-[#181818] font-semibold hover:text-[#1E3A8A] transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono tracking-widest uppercase text-[#71717A] hover:text-[#181818] transition-colors flex items-center space-x-1"
            >
              <span>Live Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#71717A] hover:text-[#181818] transition-colors"
              aria-label="View Github Repository"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
