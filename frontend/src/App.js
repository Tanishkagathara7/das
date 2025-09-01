import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

import { ThemeProvider } from './contexts/ThemeContext';
import ElegantBackground from './components/universal/ElegantBackground';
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
    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
      Team Management
    </h2>
    <p className="text-xl text-gray-600 dark:text-gray-400">
      Advanced team collaboration features coming soon...
    </p>
  </motion.div>
);

const Notifications = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    className="text-center py-20"
  >
    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
      Notifications
    </h2>
    <p className="text-xl text-gray-600 dark:text-gray-400">
      Real-time notification system coming soon...
    </p>
  </motion.div>
);

const Settings = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    className="text-center py-20"
  >
    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
      Settings
    </h2>
    <p className="text-xl text-gray-600 dark:text-gray-400">
      Advanced configuration options coming soon...
    </p>
  </motion.div>
);

function App() {
  const [activeTab, setActiveTab] = useState('home');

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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
        <ElegantBackground />
        
        <div className="flex">
          <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
          
          {/* Main Content */}
          <div className="flex-1 lg:ml-80">
            {/* Page Content */}
            <main className="p-6 lg:p-12 pt-20 lg:pt-12">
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