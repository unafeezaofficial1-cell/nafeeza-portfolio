import React from 'react';
import { motion } from 'framer-motion';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';
  const words = title.split(/\s+/);

  return (
    <div
      className={`mb-8 sm:mb-10 ${
        isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-4xl'
      } ${className}`}
    >
      {/* Main Serif Display Title */}
      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.035 } },
        }}
        aria-label={title}
        className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#181818] leading-[1.15]"
      >
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </span>
      </motion.h2>

      {/* Optional Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 sm:mt-4 text-base sm:text-lg text-[#4A4A4A] font-sans font-light leading-relaxed max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
