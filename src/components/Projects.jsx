import React from 'react';
import { motion } from 'framer-motion';
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right';
import TrendingUp from 'lucide-react/dist/esm/icons/trending-up';

const projects = [
  {
    title: "EcoLogistics AI",
    tag: "Optimization Engine",
    description: "They were spending 30% of their revenue on inefficient routing. We built a human-in-the-loop AI system that slashed costs while keeping drivers happy and routes optimized.",
    impact: "32% reduction in fuel costs",
    before: "Manual whiteboard planning",
    after: "Autonomous predictive routing",
    color: "from-blue-500/10 to-cyan-500/10"
  },
  {
    title: "Lumina Studio",
    tag: "Web & Branding",
    description: "A high-end production house needed a digital presence as sharp as their lenses. We delivered a cinematic portfolio and a complete brand refresh that captured their unique vision.",
    impact: "400% increase in inquiries",
    before: "Generic social media presence",
    after: "High-conversion cinematic hub",
    color: "from-purple-500/10 to-pink-500/10"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div>
            <h2 className="text-5xl font-bold font-outfit mb-6">Real Problems, <span className="text-nexov-blue italic">Solved</span></h2>
            <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
              We focus on the impact, not just the code. Here's how we've helped businesses transform their reality through strategic intelligence.
            </p>
          </div>
          <button className="group text-white font-bold flex items-center gap-3 hover:text-nexov-blue transition-all border-b border-white/10 pb-2 hover:border-nexov-blue/50">
            Explore All Case Studies <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="space-y-16">
          {projects.map((p, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-[4rem] border border-white/5 bg-gradient-to-br ${p.color} p-12 lg:p-24`}
            >
              {/* Abstract Shape Overlay */}
              <div className="absolute top-0 right-0 w-1/2 h-full bg-white/[0.02] -skew-x-12 translate-x-1/4"></div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
                <div>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-[10px] font-black w-fit mb-10 uppercase tracking-[0.2em]">
                    {p.tag}
                  </div>
                  <h3 className="text-4xl lg:text-6xl font-bold font-outfit mb-10">{p.title}</h3>
                  <p className="text-2xl text-gray-400 mb-12 leading-relaxed font-light">
                    {p.description}
                  </p>
                  
                  <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10 inline-flex flex-col gap-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-nexov-blue">Measurable Impact</p>
                    <div className="flex items-center gap-4">
                      <TrendingUp className="text-emerald-400" size={32} />
                      <p className="text-3xl font-bold font-outfit text-white tracking-tight">{p.impact}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-10">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Before our intervention</p>
                    <div className="glass p-10 rounded-[2.5rem] border-red-500/10 opacity-60">
                      <p className="text-xl text-gray-400 font-light leading-relaxed italic">"{p.before}"</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500">After Nexov Tech</p>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                    </div>
                    <div className="glass p-10 rounded-[2.5rem] border-emerald-500/30 bg-emerald-500/5 shadow-[0_20px_50px_rgba(16,185,129,0.1)]">
                      <p className="text-2xl text-white font-bold font-outfit leading-relaxed">{p.after}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
