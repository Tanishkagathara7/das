import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Calendar, Clock, MoreHorizontal } from 'lucide-react';
import { universalData } from '../../data/universalMockData';
import MetricCard from '../universal/MetricCard';

const Dashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.25, 0.1, 0.25, 1] 
      }
    }
  };

  const ProjectCard = ({ project, delay = 0 }) => (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-sm hover:shadow-xl transition-all duration-500">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
              {project.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>
          <motion.button
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <MoreHorizontal size={16} className="text-gray-400" />
          </motion.button>
        </div>

        <div className="space-y-4">
          {/* Progress */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 dark:text-gray-400">Progress</span>
              <span className="font-medium text-gray-900 dark:text-white">{project.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ delay: delay + 0.5, duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Meta info */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {project.team.slice(0, 3).map((member, idx) => (
                  <div
                    key={idx}
                    className="w-7 h-7 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-medium ring-2 ring-white dark:ring-gray-900"
                  >
                    {member[0]}
                  </div>
                ))}
                {project.team.length > 3 && (
                  <div className="w-7 h-7 rounded-full bg-gray-400 flex items-center justify-center text-white text-xs ring-2 ring-white dark:ring-gray-900">
                    +{project.team.length - 3}
                  </div>
                )}
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                project.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                project.status === 'In Progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                project.status === 'Review' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
              }`}>
                {project.status}
              </span>
            </div>
            <div className="flex items-center gap-1 text-gray-500 text-xs">
              <Calendar size={12} />
              <span>{new Date(project.deadline).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const ActivityItem = ({ activity, delay = 0 }) => (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay, duration: 0.6 }}
      className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-300"
    >
      <img
        src={activity.avatar}
        alt={activity.user}
        className="w-10 h-10 rounded-full ring-2 ring-gray-200 dark:ring-gray-700"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-900 dark:text-white">
          <span className="font-medium">{activity.user}</span>
          <span className="text-gray-600 dark:text-gray-400 mx-1">{activity.action}</span>
          <span className="font-medium">{activity.target}</span>
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
          <Clock size={10} />
          {activity.timestamp}
        </p>
      </div>
      <div className={`w-2 h-2 rounded-full ${
        activity.type === 'success' ? 'bg-emerald-500' :
        activity.type === 'warning' ? 'bg-orange-500' :
        'bg-blue-500'
      }`} />
    </motion.div>
  );

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="mb-8">
        <motion.h1 
          className="text-4xl font-bold mb-3"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Welcome back, {universalData.user.name.split(' ')[0]}! 👋
          </span>
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-600 dark:text-gray-400"
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Here's what's happening with your workspace today.
        </motion.p>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {universalData.metrics.map((metric, index) => (
          <MetricCard key={metric.id} metric={metric} delay={0.1 * index} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Projects Column */}
        <motion.div className="lg:col-span-2" variants={itemVariants}>
          <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Activity className="text-indigo-500" size={24} />
                Active Projects
              </h2>
              <motion.button 
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium text-sm"
                whileHover={{ scale: 1.05 }}
              >
                View all
              </motion.button>
            </div>
            <div className="space-y-4">
              {universalData.projects.slice(0, 3).map((project, idx) => (
                <ProjectCard key={project.id} project={project} delay={0.1 * idx} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Activity Feed Column */}
        <motion.div variants={itemVariants}>
          <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-sm h-fit">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
              <Activity className="text-emerald-500" size={24} />
              Recent Activity
            </h2>
            <div className="space-y-2">
              {universalData.activities.slice(0, 4).map((activity, idx) => (
                <ActivityItem key={activity.id} activity={activity} delay={0.1 * idx} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Chart Section */}
      <motion.div variants={itemVariants}>
        <div className="rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Weekly Overview
          </h2>
          <div className="grid grid-cols-7 gap-4">
            {universalData.chartData.daily.map((day, idx) => (
              <motion.div
                key={day.name}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 * idx, duration: 0.6 }}
                className="text-center"
              >
                <div className="mb-3">
                  <div 
                    className="w-full bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden"
                    style={{ height: '100px' }}
                  >
                    <motion.div
                      className="bg-gradient-to-t from-indigo-500 to-purple-500 rounded-lg"
                      initial={{ height: 0 }}
                      animate={{ height: `${(day.value / 500) * 100}%` }}
                      transition={{ delay: 0.2 * idx, duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{day.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{day.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;