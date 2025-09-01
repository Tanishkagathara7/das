import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const InteractiveOrbs = ({ count = 5, size = 'medium' }) => {
  const containerRef = useRef(null);
  const orbsRef = useRef([]);
  const { isDark } = useTheme();

  const getSizeConfig = () => {
    switch (size) {
      case 'small': return { min: 80, max: 150 };
      case 'medium': return { min: 120, max: 250 };
      case 'large': return { min: 200, max: 400 };
      default: return { min: 120, max: 250 };
    }
  };

  const sizeConfig = getSizeConfig();

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      orbsRef.current.forEach((orb, index) => {
        if (orb) {
          const rect = orb.getBoundingClientRect();
          const orbX = rect.left + rect.width / 2;
          const orbY = rect.top + rect.height / 2;
          
          const distance = Math.sqrt(
            Math.pow(clientX - orbX, 2) + Math.pow(clientY - orbY, 2)
          );
          
          const maxDistance = 300;
          if (distance < maxDistance) {
            const intensity = (maxDistance - distance) / maxDistance;
            const moveX = (clientX - orbX) * intensity * 0.1;
            const moveY = (clientY - orbY) * intensity * 0.1;
            
            orb.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + intensity * 0.2})`;
            orb.style.opacity = Math.min(0.8, 0.3 + intensity * 0.5);
          } else {
            orb.style.transform = 'translate(0px, 0px) scale(1)';
            orb.style.opacity = '0.3';
          }
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const generateOrbs = () => {
    const orbs = [];
    for (let i = 0; i < count; i++) {
      const size = Math.random() * (sizeConfig.max - sizeConfig.min) + sizeConfig.min;
      const colors = isDark 
        ? [
            'from-purple-500/20 via-purple-400/10 to-transparent',
            'from-blue-500/20 via-blue-400/10 to-transparent',
            'from-indigo-500/20 via-indigo-400/10 to-transparent',
            'from-violet-500/20 via-violet-400/10 to-transparent',
            'from-fuchsia-500/20 via-fuchsia-400/10 to-transparent'
          ]
        : [
            'from-purple-400/15 via-purple-300/8 to-transparent',
            'from-blue-400/15 via-blue-300/8 to-transparent',
            'from-indigo-400/15 via-indigo-300/8 to-transparent',
            'from-violet-400/15 via-violet-300/8 to-transparent',
            'from-fuchsia-400/15 via-fuchsia-300/8 to-transparent'
          ];

      orbs.push({
        id: i,
        size,
        left: Math.random() * 80 + 10,
        top: Math.random() * 80 + 10,
        color: colors[i % colors.length],
        animationDelay: i * 2,
        animationDuration: 15 + Math.random() * 10
      });
    }
    return orbs;
  };

  const orbs = generateOrbs();

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {orbs.map((orb, index) => (
        <motion.div
          key={orb.id}
          ref={(el) => (orbsRef.current[index] = el)}
          className={`absolute rounded-full bg-gradient-radial ${orb.color} blur-xl transition-all duration-500 ease-out`}
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.left}%`,
            top: `${orb.top}%`,
            opacity: 0.3
          }}
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -30, 30, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{
            duration: orb.animationDuration,
            delay: orb.animationDelay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Additional glow effects */}
      {orbs.slice(0, 2).map((orb, index) => (
        <motion.div
          key={`glow-${orb.id}`}
          className={`absolute rounded-full bg-gradient-radial ${orb.color} blur-3xl opacity-20`}
          style={{
            width: orb.size * 1.5,
            height: orb.size * 1.5,
            left: `${orb.left - 5}%`,
            top: `${orb.top - 5}%`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 8,
            delay: orb.animationDelay + 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

export default InteractiveOrbs;