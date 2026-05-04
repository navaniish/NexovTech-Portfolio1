import React from 'react';
import { motion } from 'framer-motion';
import Code from 'lucide-react/dist/esm/icons/code';
import Video from 'lucide-react/dist/esm/icons/video';
import Cpu from 'lucide-react/dist/esm/icons/cpu';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right';

const services = [
  {
    title: "Web Development",
    problem: "Outdated site losing you leads?",
    solution: "We build high-performance, human-centered websites that convert.",
    outcome: "Faster load times, mobile-first design, and seamless user journeys.",
    icon: <Code className="text-nexov-blue" size={32} />
  },
  {
    title: "Video & Design",
    problem: "Brand looking generic or unprofessional?",
    solution: "We create stunning visual content and identities that stand out.",
    outcome: "High-engagement videos and a premium, cohesive brand presence.",
    icon: <Video className="text-nexov-purple" size={32} />
  },
  {
    title: "AI Solutions",
    problem: "Drowning in repetitive manual tasks?",
    solution: "We implement smart AI systems that automate your workflow.",
    outcome: "Increased efficiency, lower costs, and scalable operations.",
    icon: <Cpu className="text-nexov-blue" size={32} />
  }
];

const Services = () => {
  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-5xl font-bold font-outfit mb-6">How We <span className="text-nexov-purple italic">Empower</span> You</h2>
            <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
              We don't just sell services. We deliver outcomes that transform how your business operates and how your customers feel.
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
            <span className="w-12 h-[1px] bg-white/20"></span>
            Our Expertise
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => document.getElementById('contact-details')?.scrollIntoView({ behavior: 'smooth' })}
              className="glass p-12 rounded-[2.5rem] border border-white/5 hover:border-nexov-blue/20 transition-all group relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-nexov-blue/5 blur-3xl group-hover:bg-nexov-blue/10 transition-colors"></div>
              
              <div className="mb-10 p-5 bg-white/5 w-fit rounded-2xl group-hover:bg-nexov-blue/10 transition-all duration-500">
                {service.icon}
              </div>
              
              <h3 className="text-3xl font-bold font-outfit mb-8">{service.title}</h3>
              
              <div className="space-y-8">
                <div className="relative pl-6 border-l border-white/10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">The Pain Point</p>
                  <p className="text-gray-300 italic font-light text-lg">"{service.problem}"</p>
                </div>
                
                <div className="relative pl-6 border-l border-nexov-blue/30">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nexov-blue mb-2">Our Solution</p>
                  <p className="text-white text-lg font-medium">{service.solution}</p>
                </div>
                
                <div className="relative pl-6 border-l border-emerald-500/30">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 mb-2">The Result</p>
                  <p className="text-gray-400 text-base leading-relaxed">{service.outcome}</p>
                </div>
              </div>
              
              <div className="mt-12 flex items-center gap-2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                <span>Learn more</span> <ArrowRight size={14} className="text-nexov-blue" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
