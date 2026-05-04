import React from 'react';
import Mail from 'lucide-react/dist/esm/icons/mail';
import MapPin from 'lucide-react/dist/esm/icons/map-pin';
import Phone from 'lucide-react/dist/esm/icons/phone';
import User from 'lucide-react/dist/esm/icons/user';
import Globe from 'lucide-react/dist/esm/icons/globe';
import Twitter from 'lucide-react/dist/esm/icons/twitter';
import Linkedin from 'lucide-react/dist/esm/icons/linkedin';

const Footer = () => {
  return (
    <footer className="py-24 px-6 border-t border-white/5 bg-nexov-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <div className="mb-8">
              <img src="/assets/logo.png" alt="NEXOV TECH" className="h-28 w-auto object-contain" />
            </div>
            <p className="text-lg text-gray-500 max-w-sm mb-10 leading-relaxed font-light">
              We build AI solutions that feel natural, scale seamlessly, and deliver real human impact.
            </p>
            <div className="flex gap-6">
              {[Twitter, Linkedin, Globe, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold font-outfit mb-8 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 font-medium">
              <li><a href="#about" className="hover:text-nexov-blue transition-colors">Why We Exist</a></li>
              <li><a href="#services" className="hover:text-nexov-blue transition-colors">How We Help</a></li>
              <li><a href="#projects" className="hover:text-nexov-blue transition-colors">Our Impact</a></li>
              <li><a href="#testimonials" className="hover:text-nexov-blue transition-colors">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-outfit mb-8 uppercase tracking-widest text-xs">Contact Us</h4>
            <ul className="space-y-4 text-gray-500 font-medium text-sm">
              <li className="flex items-center gap-3">
                <MapPin size={14} className="text-nexov-blue" />
                <span>India (Global)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-nexov-purple" />
                <span>+91 7075708980</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-nexov-blue" />
                <span>nexovtech@yahoo.com</span>
              </li>
              <li className="flex items-center gap-3">
                <User size={14} className="text-nexov-purple" />
                <span>TEAM NEXOTECH</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm text-gray-600 font-bold uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} NEXOV TECH. Built with heart in India.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-gray-600">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
