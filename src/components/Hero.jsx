import React from 'react';
import { motion } from 'framer-motion';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right';
import Play from 'lucide-react/dist/esm/icons/play';

const Hero = () => {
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
    <section className="relative min-h-screen flex items-center pt-24 pb-12 lg:pt-32 overflow-hidden px-4 md:px-6">
      {/* Background Animated Glows */}
      <motion.div 
        animate={{ 
          x: [0, 30, 0], 
          y: [0, 20, 0],
          scale: [1, 1.1, 1] 
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="hero-glow top-[-10%] right-[-10%] opacity-40 w-[300px] h-[300px] md:w-[600px] md:h-[600px]"
      ></motion.div>
      <motion.div 
        animate={{ 
          x: [0, -30, 0], 
          y: [0, -20, 0],
          scale: [1, 1.2, 1] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="hero-glow bottom-[-10%] left-[-10%] opacity-20 w-[250px] h-[250px] md:w-[500px] md:h-[500px]"
      ></motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10 text-center lg:text-left mt-8 lg:mt-0"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nexov-blue/10 border border-nexov-blue/20 text-nexov-blue text-[10px] md:text-xs font-bold mb-6 lg:mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nexov-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-nexov-blue"></span>
            </span>
            Available for New Projects
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold font-outfit leading-[1.1] mb-6 lg:mb-8">
            We Build Websites, <span className="gradient-text">Visual Content & AI Solutions</span> That Grow Your Business
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-8 lg:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
            From design to automation — everything you need to scale in one place.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <motion.button 
              onClick={bookCall}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-nexov-blue to-nexov-purple rounded-xl font-black flex items-center justify-center gap-2 animate-pulse-glow transition-all"
            >
              Start a Project <ArrowRight size={20} />
            </motion.button>
            
            <motion.a 
              href="https://wa.me/917075708980"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 border border-white/10 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-white"
            >
              Chat with Team
            </motion.a>
          </div>
        </motion.div>

        {/* Right Content - The Human Element */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 group bg-nexov-soft-dark">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              src="/assets/hero.png" 
              alt="Developer working at desk" 
              className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Subtle UI Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-nexov-dark/80 via-transparent to-transparent opacity-60"></div>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute bottom-8 left-8 right-8 glass p-5 rounded-2xl flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
                <Play fill="white" size={24} />
              </div>
              <div>
                <p className="text-[10px] text-nexov-blue font-bold uppercase tracking-wider">Meet the founders</p>
                <p className="text-lg font-bold font-outfit">Our human approach to tech</p>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-nexov-purple/10 blur-[100px] rounded-full -z-10"></div>
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-nexov-blue/10 blur-[100px] rounded-full -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
