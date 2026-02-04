import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Youtube, Play } from 'lucide-react';

const VideoSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/10 to-slate-950"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Youtube className="text-white" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Watch <span className="text-red-400">Demo</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See FuelTrust in action - A complete walkthrough of our platform
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden aspect-video group">
            {/* Video Placeholder/Thumbnail */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950 to-purple-950 flex items-center justify-center">
              {/* Play Button Overlay */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-24 h-24 bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-all"
                data-testid="video-play-button"
              >
                <Play className="text-white ml-1" size={40} fill="white" />
              </motion.button>

              {/* Animated Border */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute w-32 h-32 border-4 border-white/30 rounded-full"
              />
            </div>

            {/* Video Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 to-transparent p-6">
              <h3 className="text-white font-bold text-xl mb-1">FuelTrust Platform Overview</h3>
              <p className="text-gray-400 text-sm">Duration: 2:30 • Published: Jan 2025</p>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="mt-6 text-center"
          >
            <p className="text-gray-500 text-sm">
              🎥 Full demo video available upon request
            </p>
          </motion.div>
        </motion.div>

        {/* Features Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { title: 'Real-time Detection', description: 'Instant fraud identification' },
            { title: 'AI Analytics', description: 'Smart pattern recognition' },
            { title: 'Easy Integration', description: 'Seamless deployment' },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-slate-900/30 border border-slate-800 rounded-lg p-4 text-center"
            >
              <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;