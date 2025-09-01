import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  User, 
  HelpCircle, 
  Settings, 
  BarChart3, 
  Bell,
  LogOut,
  Sparkles
} from 'lucide-react';
import { mockUserData } from '../data/mockData';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'about', label: 'About Us', icon: Sparkles },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.div
        className={`fixed left-0 top-0 z-50 h-full w-80 bg-black/20 backdrop-blur-xl border-r border-white/10 transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        initial={{ x: -320 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* User Profile Section */}
        <motion.div 
          className="p-6 border-b border-white/10"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-4">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src={mockUserData.user.avatar}
                alt={mockUserData.user.name}
                className="w-12 h-12 rounded-full ring-2 ring-purple-500/50"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full ring-2 ring-black"></div>
            </motion.div>
            <div>
              <h3 className="text-white font-semibold">{mockUserData.user.name}</h3>
              <p className="text-gray-400 text-sm">{mockUserData.user.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-0.5 rounded-full">
                  {mockUserData.user.level}
                </span>
                <span className="text-xs text-gray-500">
                  {mockUserData.user.experience}/{mockUserData.user.nextLevelExp} XP
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <motion.li
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <motion.button
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600/30 to-blue-600/30 text-white border border-purple-500/30'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                    whileHover={{ 
                      scale: 1.02,
                      x: 4
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className={`p-2 rounded-lg ${
                        isActive 
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/25' 
                          : 'bg-white/5'
                      }`}
                      whileHover={!isActive ? { 
                        backgroundColor: 'rgba(147, 51, 234, 0.2)',
                        boxShadow: '0 0 20px rgba(147, 51, 234, 0.3)'
                      } : {}}
                    >
                      <Icon size={18} />
                    </motion.div>
                    <span className="font-medium">{item.label}</span>
                    {isActive && (
                      <motion.div
                        className="ml-auto w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    )}
                  </motion.button>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        {/* Logout Button */}
        <motion.div 
          className="p-4 border-t border-white/10"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200"
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="p-2 rounded-lg bg-red-500/10">
              <LogOut size={18} />
            </div>
            <span className="font-medium">Logout</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Sidebar;