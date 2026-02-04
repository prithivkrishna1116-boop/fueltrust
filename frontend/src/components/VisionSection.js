import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Rocket, ArrowRight, Zap } from 'lucide-react';

const VisionSection = ({ onDemoClick }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-green-950">
        {/* Animated Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{ type: 'spring', duration: 1 }}
          className="w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <Rocket className="text-white" size={40} />
        </motion.div>

        {/* Main Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Building a <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">Transparent Fuel Ecosystem</span> for the Future
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Join us in revolutionizing the fuel industry with cutting-edge technology, unwavering transparency, and unshakeable trust.
        </motion.p>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 mb-12">
          {['AI-Powered', 'Real-Time', 'Blockchain Ready', 'Scalable'].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="bg-gradient-to-r from-blue-500/20 to-green-500/20 border border-blue-500/30 rounded-full px-6 py-3 backdrop-blur-sm"
            >
              <span className="text-blue-300 font-semibold flex items-center space-x-2">
                <Zap size={16} />
                <span>{feature}</span>
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.7, type: 'spring' }}
        >
          <motion.button
            onClick={onDemoClick}
            className="group relative px-12 py-5 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg font-bold text-xl overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="vision-demo-button"
          >
            {/* Button Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 opacity-0 group-hover:opacity-50 blur-xl transition-opacity"></div>
            
            <span className="relative flex items-center space-x-3">
              <span>Get Started Today</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
            </span>
          </motion.button>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.9 }}
            className="mt-6 text-gray-400"
          >
            No credit card required • Free demo available
          </motion.p>
        </motion.div>

        {/* Bottom Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-20 pt-12 border-t border-slate-800"
        >
          <p className="text-3xl md:text-4xl font-light text-gray-300">
            <span className="text-blue-400 font-semibold">FuelTrust</span> — Where Technology Meets Trust
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionSection;