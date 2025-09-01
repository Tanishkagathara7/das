import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BarChart3, Users, DollarSign } from 'lucide-react';

const MetricCard = ({ metric, delay = 0 }) => {
  const iconMap = {
    BarChart3,
    Users,
    TrendingUp,
    DollarSign
  };

  const Icon = iconMap[metric.icon] || BarChart3;
  
  const colorClasses = {
    purple: {
      bg: 'from-purple-500 to-purple-600',
      light: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20',
      text: 'text-purple-600 dark:text-purple-400'
    },
    blue: {
      bg: 'from-blue-500 to-blue-600',
      light: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20',
      text: 'text-blue-600 dark:text-blue-400'
    },
    emerald: {
      bg: 'from-emerald-500 to-emerald-600',
      light: 'from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20',
      text: 'text-emerald-600 dark:text-emerald-400'
    },
    rose: {
      bg: 'from-rose-500 to-rose-600',
      light: 'from-rose-50 to-rose-100 dark:from-rose-900/20 dark:to-rose-800/20',
      text: 'text-rose-600 dark:text-rose-400'
    }
  };

  const colors = colorClasses[metric.color] || colorClasses.purple;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        delay, 
        duration: 0.6, 
        ease: [0.25, 0.1, 0.25, 1] 
      }}
      whileHover={{ 
        y: -12,
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-sm hover:shadow-xl transition-all duration-500">
        {/* Subtle gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${colors.light} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        <div className="relative flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              {metric.label}
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
              {metric.value}
            </p>
            
            {/* Trend indicator */}
            <div className={`flex items-center gap-1 text-sm ${
              metric.trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            }`}>
              {metric.trend === 'up' ? (
                <TrendingUp size={16} />
              ) : (
                <TrendingDown size={16} />
              )}
              <span className="font-medium">{metric.change}</span>
              <span className="text-gray-500 dark:text-gray-400 ml-1">vs last month</span>
            </div>
          </div>
          
          {/* Icon */}
          <motion.div
            className={`p-3 rounded-xl bg-gradient-to-r ${colors.bg} shadow-lg`}
            whileHover={{ 
              scale: 1.1,
              rotate: 5
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Icon size={24} className="text-white" />
          </motion.div>
        </div>

        {/* Animated bottom accent */}
        <motion.div
          className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${colors.bg} rounded-b-2xl`}
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: delay + 0.5, duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
};

export default MetricCard;