import React, { useState } from 'react';

/**
 * Image component with smooth fade-in, lazy loading, and editorial fallback state.
 */
export function ImageWithFallback({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/3]',
  category = 'PREVIEW',
  imageFit = 'cover',
  ...props
}) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imageFitClass = imageFit === 'contain' ? 'object-contain' : 'object-cover';

  if (error || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#EAE6DC] text-[#181818] p-6 border border-[#181818]/10 overflow-hidden ${aspectRatio} ${className}`}
      >
        <div className="absolute inset-0 paper-grain pointer-events-none opacity-40" />
        <div className="w-12 h-12 rounded-full border border-[#181818]/20 flex items-center justify-center mb-3">
          <span className="font-mono text-xs text-[#1E3A8A]">IMG</span>
        </div>
        <p className="font-mono text-[10px] tracking-widest uppercase text-[#71717A] mb-1">
          {category}
        </p>
        <p className="font-serif italic text-sm text-[#181818] text-center max-w-[200px] truncate">
          {alt || 'Editorial Asset'}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${className}`}>
      {/* Loading skeleton placeholder */}
      {!loaded && (
        <div className="absolute inset-0 bg-[#EAE6DC] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full ${imageFitClass} transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
}
