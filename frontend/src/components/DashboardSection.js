import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, AlertTriangle, Shield, Activity } from 'lucide-react';

const DashboardSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [liveData, setLiveData] = useState(0);

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setLiveData((prev) => (prev + 1) % 100);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [inView]);

  const fraudData = [
    { name: 'Jan', incidents: 12, prevented: 45 },
    { name: 'Feb', incidents: 19, prevented: 52 },
    { name: 'Mar', incidents: 8, prevented: 61 },
    { name: 'Apr', incidents: 15, prevented: 58 },
    { name: 'May', incidents: 6, prevented: 68 },
    { name: 'Jun', incidents: 4, prevented: 72 },
  ];

  const trustScores = [
    { station: 'Station A', score: 92 },
    { station: 'Station B', score: 78 },
    { station: 'Station C', score: 85 },
    { station: 'Station D', score: 65 },
    { station: 'Station E', score: 88 },
  ];

  const riskDistribution = [
    { name: 'Low Risk', value: 65, color: '#10b981' },
    { name: 'Medium Risk', value: 25, color: '#f59e0b' },
    { name: 'High Risk', value: 10, color: '#ef4444' },
  ];

  const stats = [
    { label: 'Total Stations', value: '1,234', icon: <Activity size={24} />, color: 'blue' },
    { label: 'Fraud Prevented', value: '456', icon: <Shield size={24} />, color: 'green' },
    { label: 'Active Alerts', value: '23', icon: <AlertTriangle size={24} />, color: 'orange' },
    { label: 'Avg Trust Score', value: '82%', icon: <TrendingUp size={24} />, color: 'purple' },
  ];

  return (
    <section id="dashboard" ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-cyan-950/10 to-slate-950"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="text-white" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Analytics <span className="text-cyan-400">Dashboard</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real-time monitoring and comprehensive insights
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-lg flex items-center justify-center`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <TrendingUp className="text-green-400" size={20} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Fraud Trends Chart */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <AlertTriangle className="text-orange-400" size={24} />
              <span>Fraud Detection Trends</span>
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={fraudData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="incidents" fill="#ef4444" name="Incidents" />
                <Bar dataKey="prevented" fill="#10b981" name="Prevented" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Risk Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <Shield className="text-blue-400" size={24} />
              <span>Risk Distribution</span>
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Trust Scores Table */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <TrendingUp className="text-green-400" size={24} />
            <span>Station Trust Index</span>
          </h3>
          <div className="space-y-4">
            {trustScores.map((station, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center space-x-4"
              >
                <span className="text-gray-400 w-24">{station.station}</span>
                <div className="flex-grow bg-slate-800 rounded-full h-8 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${station.score}%` } : {}}
                    transition={{ delay: 0.8 + index * 0.1, duration: 1 }}
                    className={`h-full flex items-center justify-end pr-3 text-white text-sm font-semibold ${
                      station.score >= 80
                        ? 'bg-gradient-to-r from-green-500 to-green-600'
                        : station.score >= 60
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                        : 'bg-gradient-to-r from-red-500 to-red-600'
                    }`}
                  >
                    {station.score}%
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Live Data Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/30 rounded-full px-6 py-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-3 h-3 bg-green-500 rounded-full"
            />
            <span className="text-green-400 font-semibold">Live Data Streaming</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardSection;