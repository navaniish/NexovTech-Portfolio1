import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-nexov-soft-dark/30 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <img 
                src="/assets/team.png" 
                alt="Nexov Tech Team" 
                className="rounded-[2.5rem] shadow-2xl border border-white/10"
              />
              <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl max-w-sm shadow-2xl hidden md:block">
                <p className="text-base font-medium leading-relaxed italic text-gray-200">
                  "Technology should be invisible. The results should be undeniable. We bridge that gap with empathy."
                </p>
                <div className="flex items-center gap-3 mt-6">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border-2 border-nexov-dark bg-gray-400"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-nexov-dark bg-gray-600"></div>
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">— The Nexov Collective</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-nexov-blue/10 blur-[120px] rounded-full -z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold font-outfit mb-10">Why We <span className="text-nexov-blue italic">Exist</span></h2>
            <div className="space-y-8 text-xl text-gray-400 leading-relaxed font-light">
              <p>
                A few years ago, we noticed something troubling. The "AI Revolution" was making tech feel colder, more complex, and less accessible for real businesses.
              </p>
              <p>
                Companies were being sold futuristic dreams that didn't fit their everyday reality. We saw brilliant ideas get buried under layers of unnecessary jargon and robotic interfaces.
              </p>
              <p className="text-white font-normal bg-gradient-to-r from-nexov-blue/10 to-transparent p-4 rounded-xl border-l-4 border-nexov-blue">
                So we started NEXOV TECH with a simple mission: to make AI feel like a natural extension of your team, not a replacement for it.
              </p>
              <p>
                Our approach is simple: we listen to your human struggles first, then apply technology second. No hype, no buzzwords—just systems that work and people who care.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h4 className="text-white text-lg font-bold font-outfit flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-nexov-blue/20 flex items-center justify-center text-nexov-blue text-xs">01</span>
                  Human-Centered
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">We design for the person behind the screen, ensuring every interaction feels natural and intuitive.</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-white text-lg font-bold font-outfit flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-nexov-purple/20 flex items-center justify-center text-nexov-purple text-xs">02</span>
                  Problem-First
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">We don't build tech for tech's sake. We build solutions that tackle your specific bottlenecks.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
