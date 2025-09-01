import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  Calendar,
  Trophy,
  Clock,
  ArrowUp,
  ArrowDown,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { mockUserData } from '../data/mockData';

const Dashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 30 }
    }
  };

  const StatCard = ({ icon: Icon, title, value, change, color, delay = 0 }) => (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
      whileHover={{ 
        scale: 1.02,
        y: -5
      }}
    >
      <Card className="bg-black/20 border-white/10 backdrop-blur-xl hover:border-purple-500/30 transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">{title}</p>
              <p className="text-2xl font-bold text-white mt-1">{value}</p>
              {change && (
                <div className={`flex items-center gap-1 mt-2 text-sm ${
                  change > 0 ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {change > 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                  <span>{Math.abs(change)}%</span>
                </div>
              )}
            </div>
            <motion.div
              className={`p-3 rounded-xl bg-gradient-to-r ${color} shadow-lg`}
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon size={24} className="text-white" />
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const ProjectCard = ({ project, delay = 0 }) => (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="bg-black/20 border-white/10 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-lg">{project.name}</CardTitle>
            <Badge 
              variant={project.priority === 'high' ? 'destructive' : project.priority === 'medium' ? 'default' : 'secondary'}
              className="capitalize"
            >
              {project.priority}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Progress</span>
                <span className="text-white font-medium">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-2" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {project.team.slice(0, 3).map((member, idx) => (
                  <div
                    key={idx}
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-medium ring-2 ring-black"
                  >
                    {member[0]}
                  </div>
                ))}
                {project.team.length > 3 && (
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs ring-2 ring-black">
                    +{project.team.length - 3}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 text-gray-400 text-sm">
                <Calendar size={14} />
                <span>{new Date(project.deadline).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const ActivityItem = ({ activity, delay = 0 }) => (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay }}
      className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-all duration-200"
    >
      <div className={`p-2 rounded-lg ${
        activity.type === 'completion' ? 'bg-emerald-500/20 text-emerald-400' :
        activity.type === 'start' ? 'bg-blue-500/20 text-blue-400' :
        activity.type === 'meeting' ? 'bg-purple-500/20 text-purple-400' :
        activity.type === 'upload' ? 'bg-yellow-500/20 text-yellow-400' :
        'bg-gray-500/20 text-gray-400'
      }`}>
        <Activity size={16} />
      </div>
      <div className="flex-1">
        <p className="text-white text-sm font-medium">{activity.action}</p>
        <p className="text-gray-400 text-xs">{activity.project}</p>
      </div>
      <div className="flex items-center gap-1 text-gray-500 text-xs">
        <Clock size={12} />
        <span>{activity.time}</span>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Welcome Section */}
      <motion.div variants={itemVariants}>
        <div className="mb-8">
          <motion.h1 
            className="text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-2"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Welcome back, {mockUserData.user.name.split(' ')[0]}! 👋
          </motion.h1>
          <motion.p 
            className="text-gray-400 text-lg"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Here's what's happening with your projects today.
          </motion.p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Target}
          title="Total Projects"
          value={mockUserData.stats.totalProjects}
          change={12}
          color="from-purple-500 to-purple-600"
          delay={0.1}
        />
        <StatCard
          icon={TrendingUp}
          title="Completed Tasks"
          value={mockUserData.stats.completedTasks}
          change={8}
          color="from-blue-500 to-blue-600"
          delay={0.2}
        />
        <StatCard
          icon={Users}
          title="Team Members"
          value={mockUserData.stats.teamMembers}
          change={-2}
          color="from-emerald-500 to-emerald-600"
          delay={0.3}
        />
        <StatCard
          icon={Zap}
          title="Productivity"
          value={`${mockUserData.stats.productivity}%`}
          change={5}
          color="from-yellow-500 to-orange-500"
          delay={0.4}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Projects Column */}
        <motion.div className="lg:col-span-2" variants={itemVariants}>
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="text-yellow-500" size={20} />
                Active Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockUserData.projects.slice(0, 3).map((project, idx) => (
                  <ProjectCard key={project.id} project={project} delay={0.1 * idx} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity Column */}
        <motion.div variants={itemVariants}>
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl h-fit">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="text-emerald-500" size={20} />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockUserData.recentActivities.slice(0, 5).map((activity, idx) => (
                  <ActivityItem key={activity.id} activity={activity} delay={0.1 * idx} />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Weekly Progress Chart */}
      <motion.div variants={itemVariants}>
        <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="text-blue-500" size={20} />
              Weekly Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-4">
              {mockUserData.weeklyProgress.map((day, idx) => (
                <motion.div
                  key={day.day}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * idx }}
                  className="text-center"
                >
                  <div className="mb-2">
                    <div 
                      className="w-full bg-white/10 rounded-lg overflow-hidden"
                      style={{ height: '80px' }}
                    >
                      <motion.div
                        className="bg-gradient-to-t from-purple-500 to-blue-500 rounded-lg"
                        initial={{ height: 0 }}
                        animate={{ height: `${(day.tasks / 20) * 100}%` }}
                        transition={{ delay: 0.2 * idx, duration: 0.8 }}
                      />
                    </div>
                  </div>
                  <p className="text-white text-sm font-medium">{day.day}</p>
                  <p className="text-gray-400 text-xs">{day.tasks} tasks</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;