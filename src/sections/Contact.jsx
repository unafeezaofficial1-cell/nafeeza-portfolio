import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Sparkles, MessageSquare, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HangingContactCard } from '../components/HangingContactCard';

export function Contact() {
  const { contact } = portfolioData;
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState('idle');

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email';
    }
    if (!formData.message.trim()) errs.message = 'Please enter a message';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setFormStatus('submitting');
    setTimeout(() => {
      const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
        formData.subject || `Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
      setFormStatus('success');
    }, 500);
  };

  // Staggered entrance variants for the ending
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="contact"
      className="relative pt-16 pb-20 md:pt-20 md:pb-24 border-t border-[#181818]/10 overflow-hidden bg-[#F5F3EE]"
    >
      {/* Background Subtle Paper Texture */}
      <div className="absolute inset-0 paper-grain opacity-30 pointer-events-none" />

      <div className="site-container relative z-10 flex flex-col items-center text-center">

        {/* 1. Hanging Contact Identity Card (Upper-Middle Focus) */}
        <div className="w-full max-w-4xl flex justify-center mb-8 sm:mb-10">
          <HangingContactCard />
        </div>

        {/* Staggered Closing Headline & Description */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="space-y-6 max-w-2xl mx-auto"
        >
          {/* Closing Headline: “Let's Build Something Beautiful.” */}
          <motion.h2
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#181818] leading-[1.15]"
          >
            {contact.closingHeadline}
          </motion.h2>

          {/* Centered Description */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-base sm:text-lg text-[#4A4A4A] font-light leading-relaxed max-w-xl mx-auto"
          >
            {contact.closingDescription}
          </motion.p>

          {/* Micro-Label: “LET'S CREATE SOMETHING PEOPLE REMEMBER.” */}
          <motion.div variants={itemVariants} className="pt-2">
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#1E3A8A] font-semibold">
              {contact.closingMicroLabel}
            </span>
          </motion.div>

          {/* Secondary Quick Action: Send Direct Note Trigger */}
          <motion.div variants={itemVariants} className="pt-6 flex justify-center">
            <button
              onClick={() => setIsMessageModalOpen(true)}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-[#181818]/20 bg-[#FAF8F5] text-xs font-mono tracking-wider uppercase text-[#181818] hover:bg-[#181818] hover:text-[#FAF8F5] transition-all shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#1E3A8A]" />
              <span>Send Direct Inquiry Note</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Direct Inquiry Modal */}
      <AnimatePresence>
        {isMessageModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMessageModalOpen(false)}
              className="fixed inset-0 bg-[#181818]/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-[#FAF8F5] text-[#181818] rounded-2xl border border-[#181818]/15 shadow-2xl p-6 sm:p-8 z-10"
            >
              <button
                onClick={() => setIsMessageModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full border border-[#181818]/15 hover:bg-[#181818] hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="font-serif text-2xl font-bold mb-1">Direct Inquiry</h3>
              <p className="font-sans text-xs text-[#71717A] mb-6">
                Send a message directly to {contact.email}.
              </p>

              <form onSubmit={handleSendMessage} className="space-y-4 text-left">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#181818] block font-semibold mb-1">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g. Recruiter / Collaborator"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F3EE] border border-[#181818]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30"
                  />
                  {formErrors.name && (
                    <span className="text-[10px] font-mono text-red-600">{formErrors.name}</span>
                  )}
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#181818] block font-semibold mb-1">
                    YOUR EMAIL *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F3EE] border border-[#181818]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30"
                  />
                  {formErrors.email && (
                    <span className="text-[10px] font-mono text-red-600">{formErrors.email}</span>
                  )}
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#181818] block font-semibold mb-1">
                    SUBJECT / ROLE OPPORTUNITY
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Data Analyst Opportunity in Kuwait / Reporting Project"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F3EE] border border-[#181818]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30"
                  />
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#181818] block font-semibold mb-1">
                    MESSAGE *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share role details, organization overview, or timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F3EE] border border-[#181818]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 resize-none"
                  />
                  {formErrors.message && (
                    <span className="text-[10px] font-mono text-red-600">{formErrors.message}</span>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#181818] text-[#FAF8F5] rounded text-xs font-mono tracking-wider uppercase font-medium hover:bg-[#1E3A8A] transition-colors flex items-center space-x-2"
                  >
                    <span>Transmit via Email</span>
                    <Send className="w-3 h-3" />
                  </button>

                  <span className="font-mono text-[10px] text-[#71717A]">
                    DIRECT DISPATCH
                  </span>
                </div>

                {formStatus === 'success' && (
                  <div className="p-3 rounded bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-mono flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Prepared in your mail client for delivery. Thank you!</span>
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
