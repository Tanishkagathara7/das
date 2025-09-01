import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const FloatingElements = ({ variant = 'default', density = 'medium' }) => {
  const { isDark } = useTheme();

  const getElementCount = () => {
    switch (density) {
      case 'low': return 6;
      case 'medium': return 12;
      case 'high': return 20;
      default: return 12;
    }
  };

  const generateElements = () => {
    const elements = [];
    const count = getElementCount();

    for (let i = 0; i < count; i++) {
      const size = Math.random() * 100 + 50;
      const delay = Math.random() * 10;
      const duration = Math.random() * 20 + 15;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      
      elements.push({
        id: i,
        size,
        delay,
        duration,
        x,
        y,
        opacity: Math.random() * 0.1 + 0.02,
        shape: ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)]
      });
    }
    return elements;
  };

  const elements = generateElements();

  const getShapeElement = (element) => {
    const baseClasses = "absolute will-change-transform";
    const colorClasses = isDark 
      ? "bg-gradient-to-br from-purple-500/10 to-blue-500/10" 
      : "bg-gradient-to-br from-indigo-500/5 to-purple-500/5";
    
    switch (element.shape) {
      case 'circle':
        return (
          <div 
            className={`${baseClasses} ${colorClasses} rounded-full blur-sm`}
            style={{ width: element.size, height: element.size }}
          />
        );
      case 'square':
        return (
          <div 
            className={`${baseClasses} ${colorClasses} rounded-lg blur-sm`}
            style={{ width: element.size, height: element.size }}
          />
        );
      case 'triangle':
        return (
          <div 
            className={`${baseClasses} blur-sm`}
            style={{
              width: 0,
              height: 0,
              borderLeft: `${element.size/2}px solid transparent`,
              borderRight: `${element.size/2}px solid transparent`,
              borderBottom: `${element.size}px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : 'rgba(99, 102, 241, 0.05)'}`
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            opacity: element.opacity
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          whileHover={{
            scale: 1.5,
            opacity: element.opacity * 3,
            transition: { duration: 0.3 }
          }}
        >
          {getShapeElement(element)}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;