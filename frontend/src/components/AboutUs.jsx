import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Target, 
  Zap, 
  Users, 
  Award, 
  Sparkles,
  Globe,
  Heart,
  Star
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { mockTeamData } from '../data/mockData';

const AboutUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 30 }
    }
  };

  const timelineEvents = [
    {
      year: "2020",
      title: "The Vision",
      description: "Started with a dream to revolutionize how teams collaborate and track progress.",
      icon: Sparkles,
      color: "from-purple-500 to-purple-600"
    },
    {
      year: "2021",
      title: "First Launch",
      description: "Released our MVP with core dashboard features and gained 1K+ early adopters.",
      icon: Rocket,
      color: "from-blue-500 to-blue-600"
    },
    {
      year: "2022",
      title: "Scaling Up",
      description: "Expanded our team and introduced advanced analytics and team management tools.",
      icon: Target,
      color: "from-emerald-500 to-emerald-600"
    },
    {
      year: "2023",
      title: "Global Reach",
      description: "Now serving 50K+ users worldwide with enterprise-grade features and security.",
      icon: Globe,
      color: "from-orange-500 to-orange-600"
    },
    {
      year: "2024",
      title: "AI Integration",
      description: "Pioneering the future with AI-powered insights and predictive analytics.",
      icon: Zap,
      color: "from-pink-500 to-pink-600"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "User-Centric",
      description: "Every feature we build starts with understanding our users' needs and pain points."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We constantly push boundaries to deliver cutting-edge solutions and experiences."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Great things happen when talented people work together towards a common goal."
    }
  ];

  const TeamMember = ({ member, delay = 0 }) => (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay, type: "spring", stiffness: 300 }}
      whileHover={{ 
        scale: 1.05,
        y: -10
      }}
    >
      <Card className="bg-black/20 border-white/10 backdrop-blur-xl hover:border-purple-500/30 transition-all duration-300 overflow-hidden">
        <CardContent className="p-6 text-center">
          <motion.div
            className="relative mb-4"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img
              src={member.avatar}
              alt={member.name}
              className="w-20 h-20 rounded-full mx-auto ring-4 ring-gradient-to-r from-purple-500 to-blue-500"
            />
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full ring-2 ring-black ${
              member.status === 'online' ? 'bg-green-500' :
              member.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-500'
            }`}></div>
          </motion.div>
          <h3 className="text-white font-semibold text-lg mb-1">{member.name}</h3>
          <p className="text-purple-400 text-sm mb-2">{member.role}</p>
          <p className="text-gray-400 text-xs">{member.expertise}</p>
          <motion.div
            className="mt-4 flex justify-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.3 }}
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="text-yellow-500 fill-current" />
            ))}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <motion.div
      className="space-y-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <motion.div variants={itemVariants} className="text-center">
        <motion.h1 
          className="text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
        >
          Building the Future of Work
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          We're a passionate team of innovators, designers, and engineers dedicated to creating 
          tools that empower teams to achieve extraordinary results. Our mission is to transform 
          how people collaborate, track progress, and reach their goals in the digital age.
        </motion.p>
      </motion.div>

      {/* Values Section */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-white mb-8">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, idx) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={idx}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 * idx, type: "spring", stiffness: 300 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="bg-black/20 border-white/10 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-300 h-full">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      className="mb-4 flex justify-center"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg shadow-purple-500/25">
                        <Icon size={32} className="text-white" />
                      </div>
                    </motion.div>
                    <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Timeline Section */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-white mb-12">Our Journey</h2>
        <div className="relative">
          {/* Timeline Line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-purple-500 via-blue-500 to-emerald-500 rounded-full"
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 2, delay: 0.5 }}
            style={{ height: `${(timelineEvents.length - 1) * 200 + 100}px` }}
          />
          
          {/* Timeline Events */}
          <div className="space-y-16">
            {timelineEvents.map((event, idx) => {
              const Icon = event.icon;
              const isEven = idx % 2 === 0;
              
              return (
                <motion.div
                  key={idx}
                  className={`flex items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ x: isEven ? -100 : 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 * idx, type: "spring", stiffness: 300 }}
                >
                  <div className={`flex-1 ${isEven ? 'pr-8 text-right' : 'pl-8'}`}>
                    <Card className="bg-black/20 border-white/10 backdrop-blur-xl hover:border-purple-500/30 transition-all duration-300">
                      <CardContent className="p-6">
                        <motion.div
                          className={`flex items-center gap-3 mb-3 ${isEven ? 'justify-end' : 'justify-start'}`}
                          whileHover={{ scale: 1.05 }}
                        >
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${event.color} shadow-lg`}>
                            <Icon size={20} className="text-white" />
                          </div>
                          <h3 className="text-xl font-bold text-white">{event.title}</h3>
                        </motion.div>
                        <p className="text-gray-400 leading-relaxed">{event.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Timeline Node */}
                  <motion.div
                    className="relative z-10 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/50"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 * idx + 0.2, type: "spring", stiffness: 300 }}
                    whileHover={{ scale: 1.2 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </motion.div>
                  
                  <div className={`flex-1 ${isEven ? 'pl-8' : 'pr-8 text-right'}`}>
                    <motion.span
                      className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 * idx + 0.1, type: "spring", stiffness: 300 }}
                    >
                      {event.year}
                    </motion.span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Team Section */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center text-white mb-8">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockTeamData.map((member, idx) => (
            <TeamMember key={member.id} member={member} delay={0.2 * idx} />
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div 
        variants={itemVariants}
        className="text-center"
      >
        <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20 backdrop-blur-xl">
          <CardContent className="p-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            >
              <Award className="text-yellow-500 mx-auto mb-6" size={48} />
              <h3 className="text-2xl font-bold text-white mb-4">Join Our Mission</h3>
              <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
                Ready to be part of something extraordinary? We're always looking for talented 
                individuals who share our passion for innovation and excellence.
              </p>
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default AboutUs;