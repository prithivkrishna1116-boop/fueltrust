import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '@/App.css';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import ArchitectureSection from './components/ArchitectureSection';
import SimulationSection from './components/SimulationSection';
import DashboardSection from './components/DashboardSection';
import ImpactSection from './components/ImpactSection';
import VisionSection from './components/VisionSection';
import ContactSection from './components/ContactSection';
import DemoRequestModal from './components/DemoRequestModal';
import Navigation from './components/Navigation';
import VideoSection from './components/VideoSection';

const Home = () => {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative bg-slate-950">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-green-500 to-blue-500 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <Navigation onDemoClick={() => setShowDemoModal(true)} />

      {/* Main Content */}
      <HeroSection onDemoClick={() => setShowDemoModal(true)} />
      <ProblemSection />
      <ArchitectureSection />
      <SimulationSection />
      <DashboardSection />
      <VideoSection />
      <ImpactSection />
      <VisionSection onDemoClick={() => setShowDemoModal(true)} />
      <ContactSection />

      {/* Demo Request Modal */}
      <DemoRequestModal 
        isOpen={showDemoModal} 
        onClose={() => setShowDemoModal(false)} 
      />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;