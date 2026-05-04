import React from 'react';
import { motion } from 'framer-motion';
import Calendar from 'lucide-react/dist/esm/icons/calendar';
import Heart from 'lucide-react/dist/esm/icons/heart';

const CTA = () => {
  const bookCall = () => {
    // Check if user is on mobile
    if (window.innerWidth < 768) {
      window.location.href = 'tel:+917075708980';
      return;
    }

    const contactSection = document.getElementById('contact-details');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    return false;
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      {/* Background Animated Gradient */}
      <motion.div 
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-nexov-blue/10 to-nexov-purple/10 blur-[120px] rounded-full -z-10"
      ></motion.div>

      <div className="max-w-5xl mx-auto glass p-16 md:p-24 rounded-[4rem] text-center border border-nexov-blue/20 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black mb-10 uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            Limited slots available this month
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-10 leading-tight">
            Let’s Build Something That <br />
            <span className="gradient-text">Actually Brings Results</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
            Ready to stop struggling with complex tech and start seeing real impact? Let's have a human conversation about your goals.
          </p>
          
          <div className="flex flex-col items-center gap-10">
            <motion.button 
              onClick={bookCall}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="group px-12 py-6 bg-white text-black rounded-[2rem] font-black flex items-center gap-4 text-xl shadow-[0_20px_50px_rgba(255,255,255,0.2)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.3)] transition-all animate-pulse-glow"
            >
              <Calendar size={28} className="group-hover:rotate-12 transition-transform" /> 
              Book Your Free Call
            </motion.button>
            
            <div className="flex flex-col items-center gap-4">
              <p className="text-gray-500 text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                Trusted by 50+ successful founders <Heart size={14} className="text-red-500 fill-red-500" />
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
