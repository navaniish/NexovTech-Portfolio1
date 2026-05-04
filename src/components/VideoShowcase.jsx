import React from 'react';
import { motion } from 'framer-motion';
import Play from 'lucide-react/dist/esm/icons/play';

const videos = [
  {
    title: "Brand Story: FintechFlow",
    tag: "Commercial",
    preview: "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-laptop-34281-large.mp4",
    thumbnail: "/assets/hero.png"
  },
  {
    title: "AI Product Reveal",
    tag: "Motion Graphics",
    preview: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-cloud-computing-concept-31623-large.mp4",
    thumbnail: "/assets/team.png"
  },
  {
    title: "Lumina Studio Web",
    tag: "Web Experience",
    preview: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-working-on-a-laptop-at-home-43450-large.mp4",
    thumbnail: "/assets/testimonial1.png"
  }
];

const VideoShowcase = () => {
  return (
    <section className="py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl font-bold font-outfit mb-6">Visual <span className="text-nexov-purple italic">Storytelling</span></h2>
          <p className="text-xl text-gray-400 max-w-xl">
            We bring brands to life through high-impact motion and cinematic web experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative rounded-[2.5rem] overflow-hidden bg-nexov-soft-dark border border-white/5 aspect-video"
            >
              {/* Video Preview */}
              <video 
                src={video.preview}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-nexov-dark via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="overflow-hidden">
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                  >
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-nexov-blue mb-2">{video.tag}</p>
                    <h4 className="text-xl font-bold font-outfit text-white mb-4">{video.title}</h4>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md border border-white/20">
                      <Play size={16} fill="white" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
