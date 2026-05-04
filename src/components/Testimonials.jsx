import React from 'react';
import { motion } from 'framer-motion';
import Quote from 'lucide-react/dist/esm/icons/quote';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO at FintechFlow",
    text: "They didn’t just build software, they understood our problem. The AI they integrated saved us months of manual auditing.",
    image: "/assets/testimonial1.png"
  },
  {
    name: "Marcus Thorne",
    role: "Founder of GreenLabs",
    text: "Nexov Tech feels like a part of our team. Their human approach to complex tech is exactly what we needed to scale.",
    image: "/assets/testimonial2.png"
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-32 px-6 bg-nexov-soft-dark/20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold font-outfit mb-6">Built on <span className="text-nexov-blue italic">Trust</span></h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Listen to the humans who have transformed their businesses with us.
          </p>
        </div>

        <div className="relative h-[400px] md:h-[300px]">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ 
                opacity: activeIndex === index ? 1 : 0,
                x: activeIndex === index ? 0 : -50,
                scale: activeIndex === index ? 1 : 0.95,
                zIndex: activeIndex === index ? 10 : 0
              }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className={`absolute inset-0 glass p-12 rounded-[2.5rem] flex flex-col lg:flex-row gap-10 items-center lg:items-start border border-white/5 pointer-events-none ${activeIndex === index ? 'pointer-events-auto shadow-[0_0_50px_rgba(59,130,246,0.1)]' : ''}`}
            >
              <div className="flex-shrink-0 relative">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-40 h-40 rounded-[2rem] object-cover border-2 border-nexov-blue/20"
                />
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-gradient-to-br from-nexov-blue to-nexov-purple rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <Quote size={20} fill="white" />
                </div>
              </div>
              
              <div className="flex-grow text-center lg:text-left mt-4 lg:mt-0">
                <p className="text-2xl text-gray-300 leading-relaxed mb-8 font-light italic">
                  "{t.text}"
                </p>
                <div className="h-px bg-white/10 w-16 mb-8 mx-auto lg:mx-0"></div>
                <div>
                  <h4 className="text-xl font-bold font-outfit text-white">{t.name}</h4>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Indicators */}
        <div className="flex justify-center gap-4 mt-12">
          {testimonials.map((_, i) => (
            <button 
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-500 ${activeIndex === i ? 'bg-nexov-blue w-8' : 'bg-white/10 hover:bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
