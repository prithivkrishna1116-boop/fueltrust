import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, Building2, TrendingUp, Globe, CheckCircle2, Sparkles } from 'lucide-react';

const ImpactSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const impacts = [
    {
      icon: <Users size={32} />,
      title: 'Happy Customers',
      description: 'Transparent transactions build trust and satisfaction',
      value: '10M+',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Building2 size={32} />,
      title: 'Smart Fuel Stations',
      description: 'Modern infrastructure with digital oversight',
      value: '5,000+',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Fraud Reduction',
      description: 'Significant decrease in fraudulent activities',
      value: '85%',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Globe size={32} />,
      title: 'Digital Governance',
      description: 'Comprehensive ecosystem monitoring',
      value: '24/7',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const benefits = [
    'Real-time transaction verification',
    'Automated fraud detection and alerts',
    'Comprehensive trust scoring system',
    'Data-driven decision making',
    'Regulatory compliance support',
    'Consumer protection enhancement',
  ];

  return (
    <section ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-green-950/10 to-slate-950"></div>
      <div className="absolute inset-0 opacity-5 bg-grid-pattern"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="text-white" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-green-400">Impact</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Building a transparent fuel ecosystem for the future
          </p>
        </motion.div>

        {/* Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 text-center relative overflow-hidden">
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${impact.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${impact.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <div className="text-white">{impact.icon}</div>
                </div>

                {/* Value */}
                <motion.h3
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                  className="text-4xl font-bold text-white mb-2"
                >
                  {impact.value}
                </motion.h3>

                {/* Title */}
                <h4 className="text-lg font-semibold text-white mb-2">{impact.title}</h4>
                
                {/* Description */}
                <p className="text-gray-400 text-sm">{impact.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Side - Title */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Transforming the <span className="text-green-400">Fuel Industry</span>
              </h3>
              <p className="text-gray-400 leading-relaxed">
                FuelTrust leverages cutting-edge technology to create a transparent, trustworthy, and efficient fuel ecosystem that benefits everyone.
              </p>
            </div>

            {/* Right Side - Benefits List */}
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-300">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;