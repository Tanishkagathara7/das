import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

import { ThemeProvider } from './contexts/ThemeContext';
import InteractiveBackground from './components/universal/InteractiveBackground';
import FloatingElements from './components/universal/FloatingElements';
import InteractiveOrbs from './components/universal/InteractiveOrbs';
import AnimatedGrid from './components/universal/AnimatedGrid';
import Navigation from './components/universal/Navigation';
import HomePage from './components/pages/HomePage';
import Dashboard from './components/pages/Dashboard';
import AboutUs from './components/pages/AboutUs';
import FAQ from './components/pages/FAQ';
import { Toaster } from './components/ui/sonner';

// Placeholder components for remaining tabs
const Team = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    className="text-center py-20"
  >
    <div className="relative">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-3xl blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <div className="relative bg-white/30 dark:bg-gray-900/30 backdrop-blur-xl rounded-3xl p-16 border border-white/20 dark:border-gray-800/20">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Team Management
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Advanced team collaboration features coming soon...
        </p>
      </div>
    </div>
  </motion.div>
);

const Notifications = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    className="text-center py-20"
  >
    <div className="relative">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-3xl blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <div className="relative bg-white/30 dark:bg-gray-900/30 backdrop-blur-xl rounded-3xl p-16 border border-white/20 dark:border-gray-800/20">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Notifications
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Real-time notification system coming soon...
        </p>
      </div>
    </div>
  </motion.div>
);

const Settings = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    className="text-center py-20"
  >
    <div className="relative">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-red-500/5 rounded-3xl blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          x: [0, 10, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <div className="relative bg-white/30 dark:bg-gray-900/30 backdrop-blur-xl rounded-3xl p-16 border border-white/20 dark:border-gray-800/20">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Settings
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Advanced configuration options coming soon...
        </p>
      </div>
    </div>
  </motion.div>
);

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const getBackgroundVariant = () => {
    switch (activeTab) {
      case 'home': return 'rich';
      case 'dashboard': return 'default';
      case 'about': return 'rich';
      case 'faq': return 'minimal';
      default: return 'default';
    }
  };

  const getElementDensity = () => {
    switch (activeTab) {
      case 'home': return 'high';
      case 'about': return 'medium';
      default: return 'low';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'dashboard':
        return <Dashboard />;
      case 'team':
        return <Team />;
      case 'notifications':
        return <Notifications />;
      case 'about':
        return <AboutUs />;
      case 'faq':
        return <FAQ />;
      case 'settings':
        return <Settings />;
      default:
        return <HomePage />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-gray-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
        
        {/* Layered Background System */}
        <AnimatedGrid 
          spacing={80} 
          intensity={activeTab === 'home' ? 'medium' : 'subtle'} 
        />
        
        <InteractiveBackground 
          variant={getBackgroundVariant()} 
        />
        
        <FloatingElements 
          variant="elegant" 
          density={getElementDensity()}
        />
        
        {(activeTab === 'home' || activeTab === 'about') && (
          <InteractiveOrbs 
            count={activeTab === 'home' ? 6 : 4} 
            size={activeTab === 'home' ? 'large' : 'medium'} 
          />
        )}

        {/* Page-specific animated elements */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${activeTab}`}
            className="fixed inset-0 -z-10 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {activeTab === 'dashboard' && (
              <motion.div
                className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  x: [0, 30, 0],
                  y: [0, -20, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}
            
            {activeTab === 'faq' && (
              <>
                <motion.div
                  className="absolute top-40 left-1/4 w-64 h-64 bg-gradient-to-br from-purple-500/8 to-pink-500/8 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <motion.div
                  className="absolute bottom-40 right-1/4 w-80 h-80 bg-gradient-to-br from-indigo-500/6 to-blue-500/6 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    x: [0, -40, 0]
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </>
            )}
          </motion.div>
        </AnimatePresence>
        
        <div className="flex relative z-10">
          <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
          
          {/* Main Content */}
          <div className="flex-1 lg:ml-80">
            {/* Page Content */}
            <main className="p-6 lg:p-12 pt-20 lg:pt-12 relative">
              {/* Content-specific background elements */}
              <motion.div
                className="absolute inset-0 -z-10 pointer-events-none"
                key={`content-bg-${activeTab}`}
              >
                {activeTab === 'home' && (
                  <>
                    <motion.div
                      className="absolute top-1/4 left-10 w-2 h-2 bg-purple-500/30 rounded-full"
                      animate={{
                        scale: [1, 2, 1],
                        opacity: [0.3, 0.8, 0.3]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 0
                      }}
                    />
                    <motion.div
                      className="absolute top-1/2 right-20 w-1 h-1 bg-blue-500/40 rounded-full"
                      animate={{
                        scale: [1, 3, 1],
                        opacity: [0.4, 0.9, 0.4]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: 1
                      }}
                    />
                    <motion.div
                      className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-indigo-500/35 rounded-full"
                      animate={{
                        scale: [1, 2.5, 1],
                        opacity: [0.35, 0.85, 0.35]
                      }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        delay: 2
                      }}
                    />
                  </>
                )}
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ 
                    duration: 0.4, 
                    ease: [0.25, 0.1, 0.25, 1] 
                  }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>

        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;