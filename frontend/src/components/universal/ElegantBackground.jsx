import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const ElegantBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      };
    };

    const drawElegantMesh = () => {
      const { x, y } = mouseRef.current;
      const time = Date.now() * 0.0005; // Much slower animation
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Create subtle gradient mesh
      const gradient1 = ctx.createRadialGradient(
        canvas.width * (0.2 + x * 0.05), 
        canvas.height * (0.3 + y * 0.05), 
        0,
        canvas.width * (0.2 + x * 0.05), 
        canvas.height * (0.3 + y * 0.05), 
        canvas.width * 0.6
      );
      
      if (isDark) {
        gradient1.addColorStop(0, `rgba(139, 92, 246, ${0.03 + Math.sin(time) * 0.01})`); // Soft purple
        gradient1.addColorStop(1, 'rgba(139, 92, 246, 0)');
      } else {
        gradient1.addColorStop(0, `rgba(99, 102, 241, ${0.02 + Math.sin(time) * 0.008})`); // Soft indigo
        gradient1.addColorStop(1, 'rgba(99, 102, 241, 0)');
      }
      
      const gradient2 = ctx.createRadialGradient(
        canvas.width * (0.8 - x * 0.03), 
        canvas.height * (0.7 - y * 0.03), 
        0,
        canvas.width * (0.8 - x * 0.03), 
        canvas.height * (0.7 - y * 0.03), 
        canvas.width * 0.5
      );
      
      if (isDark) {
        gradient2.addColorStop(0, `rgba(59, 130, 246, ${0.025 + Math.cos(time * 1.3) * 0.008})`); // Soft blue
        gradient2.addColorStop(1, 'rgba(59, 130, 246, 0)');
      } else {
        gradient2.addColorStop(0, `rgba(147, 51, 234, ${0.018 + Math.cos(time * 1.3) * 0.006})`); // Soft purple
        gradient2.addColorStop(1, 'rgba(147, 51, 234, 0)');
      }
      
      const gradient3 = ctx.createRadialGradient(
        canvas.width * (0.6 + x * 0.02), 
        canvas.height * (0.1 + y * 0.02), 
        0,
        canvas.width * (0.6 + x * 0.02), 
        canvas.height * (0.1 + y * 0.02), 
        canvas.width * 0.4
      );
      
      if (isDark) {
        gradient3.addColorStop(0, `rgba(16, 185, 129, ${0.02 + Math.sin(time * 0.8) * 0.006})`); // Soft emerald
        gradient3.addColorStop(1, 'rgba(16, 185, 129, 0)');
      } else {
        gradient3.addColorStop(0, `rgba(236, 72, 153, ${0.015 + Math.sin(time * 0.8) * 0.005})`); // Soft pink
        gradient3.addColorStop(1, 'rgba(236, 72, 153, 0)');
      }
      
      // Draw gradients with blend mode
      ctx.globalCompositeOperation = 'screen';
      
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = gradient3;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.globalCompositeOperation = 'source-over';
      
      animationId = requestAnimationFrame(drawElegantMesh);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    drawElegantMesh();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [isDark]);

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 3, ease: "easeOut" }}
    />
  );
};

export default ElegantBackground;