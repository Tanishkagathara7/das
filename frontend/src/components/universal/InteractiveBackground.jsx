import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const InteractiveBackground = ({ variant = 'default' }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const particlesRef = useRef([]);
  const { isDark } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      };
    };

    // Initialize floating particles
    const initParticles = () => {
      particlesRef.current = [];
      const particleCount = variant === 'rich' ? 80 : variant === 'minimal' ? 30 : 50;
      
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.1,
          hue: Math.random() * 60 + 220, // Blue-purple range
          life: Math.random() * 100
        });
      }
    };

    const drawParticles = () => {
      const { x, y } = mouseRef.current;
      const mouseInfluence = 100;
      
      particlesRef.current.forEach((particle, index) => {
        // Mouse interaction
        const dx = (x * canvas.width) - particle.x;
        const dy = (y * canvas.height) - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouseInfluence) {
          const force = (mouseInfluence - distance) / mouseInfluence;
          particle.x -= dx * force * 0.01;
          particle.y -= dy * force * 0.01;
          particle.opacity = Math.min(0.8, particle.opacity + force * 0.02);
        } else {
          particle.opacity = Math.max(0.1, particle.opacity - 0.005);
        }

        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.life += 0.5;

        // Boundary wrapping
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        
        if (variant === 'rich') {
          // Glowing orbs
          const gradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size * 3
          );
          gradient.addColorStop(0, `hsla(${particle.hue}, 70%, 60%, 0.8)`);
          gradient.addColorStop(1, `hsla(${particle.hue}, 70%, 60%, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Simple dots
          ctx.fillStyle = `hsla(${particle.hue}, 60%, ${isDark ? '70%' : '50%'}, ${particle.opacity})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();

        // Connection lines for rich variant
        if (variant === 'rich') {
          particlesRef.current.slice(index + 1).forEach(otherParticle => {
            const dx2 = particle.x - otherParticle.x;
            const dy2 = particle.y - otherParticle.y;
            const distance2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
            
            if (distance2 < 120) {
              ctx.save();
              ctx.globalAlpha = (120 - distance2) / 120 * 0.1;
              ctx.strokeStyle = `hsla(${(particle.hue + otherParticle.hue) / 2}, 60%, 60%, 1)`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.stroke();
              ctx.restore();
            }
          });
        }
      });
    };

    const drawGradientMesh = () => {
      const { x, y } = mouseRef.current;
      const time = Date.now() * 0.0003;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Create multiple gradient layers
      const gradients = [
        {
          x: 0.2 + x * 0.1 + Math.sin(time) * 0.05,
          y: 0.3 + y * 0.1 + Math.cos(time * 1.2) * 0.05,
          size: 0.6,
          color: isDark ? 'rgba(139, 92, 246, 0.08)' : 'rgba(99, 102, 241, 0.05)',
          intensity: 0.03 + Math.sin(time) * 0.01
        },
        {
          x: 0.8 - x * 0.08 + Math.cos(time * 0.8) * 0.04,
          y: 0.7 - y * 0.08 + Math.sin(time * 1.5) * 0.04,
          size: 0.5,
          color: isDark ? 'rgba(59, 130, 246, 0.06)' : 'rgba(147, 51, 234, 0.04)',
          intensity: 0.025 + Math.cos(time * 1.3) * 0.008
        },
        {
          x: 0.6 + x * 0.05 + Math.sin(time * 1.1) * 0.03,
          y: 0.1 + y * 0.05 + Math.cos(time * 0.9) * 0.03,
          size: 0.4,
          color: isDark ? 'rgba(16, 185, 129, 0.05)' : 'rgba(236, 72, 153, 0.03)',
          intensity: 0.02 + Math.sin(time * 0.8) * 0.006
        }
      ];

      ctx.globalCompositeOperation = 'screen';
      
      gradients.forEach(grad => {
        const gradient = ctx.createRadialGradient(
          canvas.width * grad.x, 
          canvas.height * grad.y, 
          0,
          canvas.width * grad.x, 
          canvas.height * grad.y, 
          canvas.width * grad.size
        );
        
        gradient.addColorStop(0, grad.color.replace(/[\d.]+\)$/, `${grad.intensity})`));
        gradient.addColorStop(1, grad.color.replace(/[\d.]+\)$/, '0)'));
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });
      
      ctx.globalCompositeOperation = 'source-over';
    };

    const drawFloatingShapes = () => {
      const { x, y } = mouseRef.current;
      const time = Date.now() * 0.0005;
      
      // Floating geometric shapes
      const shapes = [
        { x: 0.1, y: 0.2, size: 40, rotation: time, shape: 'triangle' },
        { x: 0.9, y: 0.8, size: 35, rotation: -time * 0.8, shape: 'square' },
        { x: 0.8, y: 0.2, size: 30, rotation: time * 1.2, shape: 'hexagon' },
        { x: 0.2, y: 0.7, size: 25, rotation: -time * 0.6, shape: 'circle' },
      ];

      shapes.forEach(shape => {
        ctx.save();
        ctx.translate(
          canvas.width * (shape.x + Math.sin(time + shape.x) * 0.02),
          canvas.height * (shape.y + Math.cos(time + shape.y) * 0.02)
        );
        ctx.rotate(shape.rotation);
        
        // Mouse interaction effect
        const dx = (x * canvas.width) - (canvas.width * shape.x);
        const dy = (y * canvas.height) - (canvas.height * shape.y);
        const distance = Math.sqrt(dx * dx + dy * dy);
        const scale = distance < 150 ? 1 + (150 - distance) / 150 * 0.5 : 1;
        
        ctx.scale(scale, scale);
        ctx.globalAlpha = 0.03 + (distance < 150 ? (150 - distance) / 150 * 0.05 : 0);
        
        const gradient = ctx.createLinearGradient(-shape.size, -shape.size, shape.size, shape.size);
        gradient.addColorStop(0, isDark ? 'rgba(139, 92, 246, 0.1)' : 'rgba(99, 102, 241, 0.08)');
        gradient.addColorStop(1, isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(147, 51, 234, 0.08)');
        ctx.fillStyle = gradient;
        
        // Draw different shapes
        ctx.beginPath();
        switch (shape.shape) {
          case 'triangle':
            ctx.moveTo(0, -shape.size);
            ctx.lineTo(-shape.size * 0.866, shape.size * 0.5);
            ctx.lineTo(shape.size * 0.866, shape.size * 0.5);
            break;
          case 'square':
            ctx.rect(-shape.size/2, -shape.size/2, shape.size, shape.size);
            break;
          case 'hexagon':
            for (let i = 0; i < 6; i++) {
              const angle = (i * Math.PI) / 3;
              const px = Math.cos(angle) * shape.size;
              const py = Math.sin(angle) * shape.size;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            break;
          case 'circle':
            ctx.arc(0, 0, shape.size, 0, Math.PI * 2);
            break;
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    };

    const animate = () => {
      drawGradientMesh();
      
      if (variant === 'rich' || variant === 'default') {
        drawFloatingShapes();
        drawParticles();
      }
      
      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [isDark, variant, mounted]);

  if (!mounted) return null;

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: "easeOut" }}
    />
  );
};

export default InteractiveBackground;