import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import About from './components/About';
import Services from './components/Services';
import VideoShowcase from './components/VideoShowcase';
import Testimonials from './components/Testimonials';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-nexov-dark text-white selection:bg-nexov-blue/30">
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <About />
        <Services />
        <VideoShowcase />
        <Projects />
        <Testimonials />
        <Contact />
        <CTA />
      </main>
      <Chatbot />
      <Footer />
      
      {/* Subtle Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-50 overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-nexov-blue/5 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-nexov-purple/5 blur-[150px] rounded-full"></div>
      </div>
    </div>
  );
}

export default App;
