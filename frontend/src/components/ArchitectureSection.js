import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Smartphone, Database, Shield, Activity, Brain, AlertCircle, Bell, BarChart3, ArrowRight } from 'lucide-react';

const ArchitectureSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeModule, setActiveModule] = useState(0);

  const modules = [
    { icon: <Smartphone size={24} />, name: 'User App Interface', color: 'blue' },
    { icon: <Database size={24} />, name: 'Fuel Transaction Simulator', color: 'green' },
    { icon: <Shield size={24} />, name: 'Fraud Detection Engine', color: 'red' },
    { icon: <Activity size={24} />, name: 'Adulteration Detection', color: 'orange' },
    { icon: <Brain size={24} />, name: 'AI Pattern Analyzer', color: 'purple' },
    { icon: <AlertCircle size={24} />, name: 'Risk Scoring Engine', color: 'yellow' },
    { icon: <Bell size={24} />, name: 'Alert System', color: 'pink' },
    { icon: <BarChart3 size={24} />, name: 'Central Dashboard', color: 'cyan' },
  ];

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setActiveModule((prev) => (prev + 1) % modules.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [inView, modules.length]);

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    red: 'from-red-500 to-red-600',
    orange: 'from-orange-500 to-orange-600',
    purple: 'from-purple-500 to-purple-600',
    yellow: 'from-yellow-500 to-yellow-600',
    pink: 'from-pink-500 to-pink-600',
    cyan: 'from-cyan-500 to-cyan-600',
  };

  return (
    <section id="architecture" ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/10 to-slate-950"></div>
      <div className="absolute inset-0 opacity-5 bg-grid-pattern"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Database className="text-white" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            System <span className="text-blue-400">Architecture</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive digital ecosystem powered by AI and real-time data analysis
          </p>
        </motion.div>

        {/* Architecture Diagram */}
        <div className="relative">
          {/* Connection Lines - Animated */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            {modules.map((_, i) => {
              if (i < modules.length - 1) {
                return (
                  <motion.line
                    key={i}
                    x1="50%"
                    y1={`${(i / modules.length) * 100 + 10}%`}
                    x2="50%"
                    y2={`${((i + 1) / modules.length) * 100 + 10}%`}
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ delay: i * 0.2, duration: 0.5 }}
                  />
                );
              }
              return null;
            })}
          </svg>

          {/* Modules Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <motion.div
                  animate={{
                    scale: activeModule === index ? 1.1 : 1,
                    y: activeModule === index ? -10 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`relative bg-slate-900/70 backdrop-blur-sm border-2 ${
                    activeModule === index ? 'border-blue-500' : 'border-slate-700'
                  } rounded-xl p-6 text-center cursor-pointer group hover:border-blue-500 transition-all`}
                  onClick={() => setActiveModule(index)}
                >
                  {/* Glow Effect */}
                  {activeModule === index && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-blue-500/20 rounded-xl blur-xl"
                    />
                  )}

                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${colorClasses[module.color]} rounded-lg flex items-center justify-center mx-auto mb-4 transform group-hover:rotate-12 transition-transform`}
                  >
                    <div className="text-white">{module.icon}</div>
                  </div>

                  {/* Module Name */}
                  <h3 className="text-white font-semibold text-sm">{module.name}</h3>

                  {/* Data Flow Indicator */}
                  {activeModule === index && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute -bottom-4 left-1/2 transform -translate-x-1/2"
                    >
                      <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <ArrowRight className="text-blue-400 rotate-90" size={24} />
                      </motion.div>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Data Flow Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-blue-500/10 border border-blue-500/30 rounded-lg px-8 py-4">
            <p className="text-blue-300 font-semibold flex items-center space-x-2">
              <Activity className="animate-pulse" size={20} />
              <span>Real-time data packets flowing through the system</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ArchitectureSection;