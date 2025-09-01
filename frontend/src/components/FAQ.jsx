import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  MessageCircle,
  Mail,
  Phone,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Input } from './ui/input';
import { mockFAQData } from '../data/mockData';

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default
  const [searchTerm, setSearchTerm] = useState('');

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const filteredFAQs = mockFAQData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const supportOptions = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Get instant help from our support team",
      color: "from-blue-500 to-blue-600",
      action: "Start Chat"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us a detailed message",
      color: "from-purple-500 to-purple-600",
      action: "Send Email"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak directly with our experts",
      color: "from-emerald-500 to-emerald-600",
      action: "Call Now"
    }
  ];

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="text-center">
        <motion.div
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mb-6 shadow-lg shadow-purple-500/25"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <HelpCircle size={32} className="text-white" />
        </motion.div>
        <motion.h1 
          className="text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
        >
          Frequently Asked Questions
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-400 max-w-2xl mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Find answers to common questions about our platform, features, and services.
        </motion.p>
      </motion.div>

      {/* Search Bar */}
      <motion.div variants={itemVariants} className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search frequently asked questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 pr-4 py-4 bg-black/20 border-white/10 backdrop-blur-xl text-white placeholder-gray-400 rounded-xl focus:border-purple-500/50 focus:ring-purple-500/20 text-lg"
          />
        </div>
      </motion.div>

      {/* FAQ Items */}
      <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
        <Card className="bg-black/20 border-white/10 backdrop-blur-xl overflow-hidden">
          <CardContent className="p-0">
            <AnimatePresence>
              {filteredFAQs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <motion.button
                    onClick={() => toggleItem(index)}
                    className="w-full p-6 text-left hover:bg-white/5 transition-all duration-200 focus:outline-none focus:bg-white/5"
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <motion.div
                          className={`p-2 rounded-lg transition-all duration-300 ${
                            openItems.has(index)
                              ? 'bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg shadow-purple-500/25'
                              : 'bg-white/10'
                          }`}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Sparkles size={16} className="text-white" />
                        </motion.div>
                        <h3 className="text-lg font-semibold text-white pr-4">
                          {faq.question}
                        </h3>
                      </div>
                      <motion.div
                        animate={{ rotate: openItems.has(index) ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown 
                          size={20} 
                          className={`transition-colors duration-200 ${
                            openItems.has(index) ? 'text-purple-400' : 'text-gray-400'
                          }`}
                        />
                      </motion.div>
                    </div>
                  </motion.button>
                  
                  <AnimatePresence>
                    {openItems.has(index) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -10, opacity: 0 }}
                          transition={{ delay: 0.1 }}
                          className="px-6 pb-6"
                        >
                          <div className="ml-12 p-4 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-lg border border-purple-500/10">
                            <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </CardContent>
        </Card>

        {filteredFAQs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <HelpCircle size={48} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No results found</h3>
            <p className="text-gray-500">Try adjusting your search terms or browse all questions.</p>
          </motion.div>
        )}
      </motion.div>

      {/* Support Options */}
      <motion.div variants={itemVariants}>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Still Need Help?</h2>
          <p className="text-gray-400">Our support team is here to assist you 24/7</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {supportOptions.map((option, idx) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={idx}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 * idx, type: "spring", stiffness: 300 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="bg-black/20 border-white/10 backdrop-blur-xl hover:border-purple-500/30 transition-all duration-300 h-full">
                  <CardHeader className="text-center pb-2">
                    <motion.div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${option.color} shadow-lg mb-4`}
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon size={24} className="text-white" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-white">{option.title}</h3>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <p className="text-gray-400 mb-4">{option.description}</p>
                    <motion.button
                      className={`w-full py-2 px-4 bg-gradient-to-r ${option.color} text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {option.action}
                    </motion.button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FAQ;