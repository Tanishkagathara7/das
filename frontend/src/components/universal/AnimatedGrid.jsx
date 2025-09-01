import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const AnimatedGrid = ({ spacing = 60, intensity = 'subtle' }) => {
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

    const drawAnimatedGrid = () => {
      const { x, y } = mouseRef.current;
      const time = Date.now() * 0.001;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const gridSpacing = spacing;
      const cols = Math.ceil(canvas.width / gridSpacing) + 1;
      const rows = Math.ceil(canvas.height / gridSpacing) + 1;
      
      // Base opacity based on intensity
      const baseOpacity = intensity === 'subtle' ? 0.03 : intensity === 'medium' ? 0.06 : 0.1;
      
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const gridX = i * gridSpacing;
          const gridY = j * gridSpacing;
          
          // Distance from mouse
          const mouseDistance = Math.sqrt(
            Math.pow((x * canvas.width) - gridX, 2) + 
            Math.pow((y * canvas.height) - gridY, 2)
          );
          
          // Animation wave
          const wave = Math.sin(time + (i * 0.1) + (j * 0.1)) * 0.5 + 0.5;
          const wave2 = Math.cos(time * 0.7 + (i * 0.08) + (j * 0.12)) * 0.5 + 0.5;
          
          // Mouse interaction
          const maxDistance = 200;
          const mouseEffect = mouseDistance < maxDistance 
            ? (maxDistance - mouseDistance) / maxDistance 
            : 0;
          
          // Final opacity
          const opacity = baseOpacity + (wave * 0.02) + (wave2 * 0.01) + (mouseEffect * 0.05);
          
          // Draw dot
          ctx.save();
          ctx.globalAlpha = opacity;
          ctx.fillStyle = isDark 
            ? `hsl(${240 + wave * 20}, 60%, 70%)` 
            : `hsl(${220 + wave * 15}, 50%, 50%)`;
          
          const dotSize = 1 + mouseEffect * 2 + wave * 0.5;
          ctx.beginPath();
          ctx.arc(gridX, gridY, dotSize, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          
          // Draw connecting lines for nearby points
          if (intensity !== 'subtle' && mouseEffect > 0.3) {
            const connections = [
              { dx: gridSpacing, dy: 0 }, // right
              { dx: 0, dy: gridSpacing }, // down
              { dx: gridSpacing, dy: gridSpacing }, // diagonal
            ];
            
            connections.forEach(({ dx, dy }) => {
              const nextX = gridX + dx;
              const nextY = gridY + dy;
              
              if (nextX < canvas.width && nextY < canvas.height) {
                ctx.save();
                ctx.globalAlpha = mouseEffect * 0.2;
                ctx.strokeStyle = isDark 
                  ? `hsl(${240 + wave * 20}, 60%, 70%)` 
                  : `hsl(${220 + wave * 15}, 50%, 50%)`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(gridX, gridY);
                ctx.lineTo(nextX, nextY);
                ctx.stroke();
                ctx.restore();
              }
            });
          }
        }
      }
      
      animationId = requestAnimationFrame(drawAnimatedGrid);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    drawAnimatedGrid();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [isDark, spacing, intensity]);

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 -z-20 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    />
  );
};

export default AnimatedGrid;