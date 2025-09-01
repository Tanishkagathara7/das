import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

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

    const drawGradientMesh = () => {
      const { x, y } = mouseRef.current;
      const time = Date.now() * 0.001;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Create gradient mesh
      const gradient1 = ctx.createRadialGradient(
        canvas.width * (0.2 + x * 0.1), 
        canvas.height * (0.3 + y * 0.1), 
        0,
        canvas.width * (0.2 + x * 0.1), 
        canvas.height * (0.3 + y * 0.1), 
        canvas.width * 0.8
      );
      gradient1.addColorStop(0, `rgba(147, 51, 234, ${0.1 + Math.sin(time) * 0.05})`); // Purple
      gradient1.addColorStop(1, 'rgba(147, 51, 234, 0)');
      
      const gradient2 = ctx.createRadialGradient(
        canvas.width * (0.8 - x * 0.1), 
        canvas.height * (0.7 - y * 0.1), 
        0,
        canvas.width * (0.8 - x * 0.1), 
        canvas.height * (0.7 - y * 0.1), 
        canvas.width * 0.6
      );
      gradient2.addColorStop(0, `rgba(59, 130, 246, ${0.08 + Math.cos(time * 1.2) * 0.04})`); // Blue
      gradient2.addColorStop(1, 'rgba(59, 130, 246, 0)');
      
      const gradient3 = ctx.createRadialGradient(
        canvas.width * (0.6 + x * 0.05), 
        canvas.height * (0.1 + y * 0.05), 
        0,
        canvas.width * (0.6 + x * 0.05), 
        canvas.height * (0.1 + y * 0.05), 
        canvas.width * 0.4
      );
      gradient3.addColorStop(0, `rgba(16, 185, 129, ${0.06 + Math.sin(time * 0.8) * 0.03})`); // Emerald
      gradient3.addColorStop(1, 'rgba(16, 185, 129, 0)');
      
      // Draw gradients
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = gradient3;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      animationId = requestAnimationFrame(drawGradientMesh);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    drawGradientMesh();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    />
  );
};

export default AnimatedBackground;