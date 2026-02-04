import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { AlertTriangle, DollarSign, Users, TrendingDown, CircleAlert, Fuel } from 'lucide-react';

const ProblemSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const problems = [
    {
      icon: <Fuel size={40} />,
      title: 'Fuel Adulteration',
      description: 'Mixed or contaminated fuel causing vehicle damage and performance issues',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: <AlertTriangle size={40} />,
      title: 'Quantity Fraud',
      description: 'Customers not receiving the full amount of fuel they paid for',
      color: 'from-orange-500 to-yellow-500',
    },
    {
      icon: <DollarSign size={40} />,
      title: 'Price Manipulation',
      description: 'Inconsistent pricing and hidden charges leading to financial losses',
      color: 'from-yellow-500 to-red-500',
    },
    {
      icon: <Users size={40} />,
      title: 'Consumer Confusion',
      description: 'Lack of transparency leaves customers uncertain and frustrated',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <TrendingDown size={40} />,
      title: 'Trust Erosion',
      description: 'Repeated incidents destroy customer confidence in fuel stations',
      color: 'from-blue-500 to-purple-500',
    },
    {
      icon: <CircleAlert size={40} />,
      title: 'Data Mismatch',
      description: 'No reliable system to verify actual fuel dispensed vs. recorded data',
      color: 'from-red-500 to-pink-500',
    },
  ];

  return (
    <section id="problem" ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-red-950/10 to-slate-950"></div>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="text-white" size={32} />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The <span className="text-red-400">Problem</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Current fuel dispensing systems lack transparency, leading to widespread fraud and customer distrust
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group"
            >
              {/* Card */}
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 h-full overflow-hidden">
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${problem.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`w-20 h-20 bg-gradient-to-br ${problem.color} rounded-lg flex items-center justify-center mb-4 transform group-hover:rotate-6 transition-transform duration-300`}>
                  <div className="text-white">{problem.icon}</div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{problem.title}</h3>
                <p className="text-gray-400 leading-relaxed">{problem.description}</p>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${problem.color} blur-sm`}></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-red-500/10 border border-red-500/30 rounded-lg px-8 py-4">
            <p className="text-red-300 text-lg font-semibold">
              💡 These challenges cost the industry billions annually and erode public trust
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;