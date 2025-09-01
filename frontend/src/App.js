import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './App.css';
import AnimatedBackground from './components/AnimatedBackground';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { Toaster } from './components/ui/sonner';

// Placeholder components for other tabs
const Profile = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-white"
  >
    <h2 className="text-3xl font-bold mb-4">Profile</h2>
    <p className="text-gray-400">Profile section coming soon...</p>
  </motion.div>
);

const Analytics = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-white"
  >
    <h2 className="text-3xl font-bold mb-4">Analytics</h2>
    <p className="text-gray-400">Analytics section coming soon...</p>
  </motion.div>
);

const Notifications = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-white"
  >
    <h2 className="text-3xl font-bold mb-4">Notifications</h2>
    <p className="text-gray-400">Notifications section coming soon...</p>
  </motion.div>
);

const About = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-white"
  >
    <h2 className="text-3xl font-bold mb-4">About Us</h2>
    <p className="text-gray-400">About section coming soon...</p>
  </motion.div>
);

const FAQ = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-white"
  >
    <h2 className="text-3xl font-bold mb-4">FAQ</h2>
    <p className="text-gray-400">FAQ section coming soon...</p>
  </motion.div>
);

const Settings = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-white"
  >
    <h2 className="text-3xl font-bold mb-4">Settings</h2>
    <p className="text-gray-400">Settings section coming soon...</p>
  </motion.div>
);

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'profile':
        return <Profile />;
      case 'analytics':
        return <Analytics />;
      case 'notifications':
        return <Notifications />;
      case 'about':
        return <About />;
      case 'faq':
        return <FAQ />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      <AnimatedBackground />
      
      <div className="flex">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
        
        {/* Main Content */}
        <div className="flex-1 lg:ml-80">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between p-4 border-b border-white/10 backdrop-blur-xl">
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              FutureDash
            </h1>
            <motion.button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>

          {/* Page Content */}
          <main className="p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      <Toaster />
    </div>
  );
}

export default App;