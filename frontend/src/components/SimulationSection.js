import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Play, CheckCircle2, XCircle, AlertTriangle, TrendingUp, Fuel } from 'lucide-react';

const SimulationSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [isSimulating, setIsSimulating] = useState(false);
  const [step, setStep] = useState(0);

  const simulationSteps = [
    { label: 'User enters fuel amount', value: '50 Liters', icon: <Fuel size={20} />, status: 'input' },
    { label: 'System calculating expected fuel', value: '50.00 L', icon: <TrendingUp size={20} />, status: 'processing' },
    { label: 'Actual fuel dispensed detected', value: '47.50 L', icon: <AlertTriangle size={20} />, status: 'warning' },
    { label: 'AI detecting mismatch', value: '2.5 L deficit', icon: <XCircle size={20} />, status: 'error' },
    { label: 'Fraud flag activated', value: 'ALERT', icon: <AlertTriangle size={20} />, status: 'alert' },
    { label: 'Trust score updated', value: '65% → 45%', icon: <TrendingUp size={20} />, status: 'complete' },
  ];

  const startSimulation = () => {
    setIsSimulating(true);
    setStep(0);
    
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= simulationSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => setIsSimulating(false), 2000);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'input': return 'from-blue-500 to-blue-600';
      case 'processing': return 'from-cyan-500 to-cyan-600';
      case 'warning': return 'from-yellow-500 to-yellow-600';
      case 'error': return 'from-red-500 to-red-600';
      case 'alert': return 'from-orange-500 to-orange-600';
      case 'complete': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <section ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-purple-950/10 to-slate-950"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="text-white" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Live <span className="text-purple-400">Simulation</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Watch how our system detects fraud in real-time
          </p>
          
          {!isSimulating && (
            <motion.button
              onClick={startSimulation}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold flex items-center space-x-2 mx-auto hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="start-simulation-button"
            >
              <Play size={20} />
              <span>Start Simulation</span>
            </motion.button>
          )}
        </motion.div>

        {/* Simulation Display */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400 text-sm">Progress</span>
                <span className="text-blue-400 text-sm font-semibold">
                  {isSimulating ? `${Math.round(((step + 1) / simulationSteps.length) * 100)}%` : '0%'}
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                  initial={{ width: '0%' }}
                  animate={{ width: isSimulating ? `${((step + 1) / simulationSteps.length) * 100}%` : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Simulation Steps */}
            <div className="space-y-4">
              <AnimatePresence>
                {simulationSteps.map((simStep, index) => (
                  index <= step && isSimulating && (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center space-x-4 bg-slate-800/50 rounded-lg p-4"
                    >
                      {/* Icon */}
                      <div className={`w-12 h-12 bg-gradient-to-br ${getStatusColor(simStep.status)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <div className="text-white">{simStep.icon}</div>
                      </div>

                      {/* Content */}
                      <div className="flex-grow">
                        <h4 className="text-white font-semibold">{simStep.label}</h4>
                        <p className="text-gray-400 text-sm">{simStep.value}</p>
                      </div>

                      {/* Status Indicator */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex-shrink-0"
                      >
                        {index === step ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                            className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full"
                          />
                        ) : (
                          <CheckCircle2 className="text-green-500" size={24} />
                        )}
                      </motion.div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>

            {/* Result Display */}
            {isSimulating && step >= simulationSteps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 bg-gradient-to-r from-red-500/20 to-orange-500/20 border-2 border-red-500 rounded-xl p-6 text-center"
              >
                <AlertTriangle className="text-red-400 mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold text-white mb-2">Fraud Detected!</h3>
                <p className="text-gray-300">Station trust score decreased. Authorities notified.</p>
              </motion.div>
            )}

            {/* Placeholder when not simulating */}
            {!isSimulating && (
              <div className="text-center py-12 text-gray-500">
                <Play size={64} className="mx-auto mb-4 opacity-20" />
                <p>Click "Start Simulation" to see the system in action</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimulationSection;