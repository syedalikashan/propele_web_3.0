'use client';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Cloud, Brain } from 'lucide-react';
import { useState, useEffect } from 'react';

export function AnimatedDiagram() {
  const [displayedCode, setDisplayedCode] = useState('');
  const [transform3D, setTransform3D] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const codeLines = [
    'function buildApp() {',
    '  const design = create();',
    '  const code = develop();',
    '  return deploy(code);',
    '}'
  ];
  const fullCode = codeLines.join('\n');

  useEffect(() => {
    let index = 0;
    let isTyping = true;
    
    const animate = () => {
      const interval = setInterval(() => {
        if (isTyping) {
          // Typing phase
          if (index <= fullCode.length) {
            setDisplayedCode(fullCode.substring(0, index));
            index++;
          } else {
            // Finished typing, wait 1.5s then start deleting
            clearInterval(interval);
            setTimeout(() => {
              isTyping = false;
              index = fullCode.length;
              animate();
            }, 1500);
          }
        } else {
          // Deleting phase (backspace)
          if (index >= 0) {
            setDisplayedCode(fullCode.substring(0, index));
            index--;
          } else {
            // Finished deleting, wait 0.5s then start typing again
            clearInterval(interval);
            setTimeout(() => {
              isTyping = true;
              index = 0;
              animate();
            }, 500);
          }
        }
      }, isTyping ? 50 : 30); // Faster deletion
      
      return interval;
    };
    
    const interval = animate();

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [fullCode]);

  return (
    <div 
      className="relative w-full h-[440px] mx-auto"
      style={{
        transform: transform3D,
        transition: 'transform 0.2s ease-out',
        transformStyle: 'preserve-3d',
        maxWidth: '450px',
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -20;
        const rotateY = ((x - centerX) / centerX) * 20;
        setTransform3D(`perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
      }}
      onMouseLeave={() => {
        setTransform3D('perspective(600px) rotateX(0deg) rotateY(0deg)');
      }}
    >
      {/* Brain Icon Box - Top */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0 }}
        whileHover={{ y: -5, scale: 1.1 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[90px] h-[90px] bg-white rounded-2xl flex items-center justify-center border-2 border-gray-200 hover:border-[#60A5FA]/50 transition-all"
        style={{ 
          zIndex: 15,
          transformStyle: 'preserve-3d',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 30px rgba(96, 165, 250, 0.3)',
        }}
      >
        <Brain className="w-10 h-10 text-[#60A5FA]" strokeWidth={1.5} />
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#60A5FA]/20 to-[#60A5FA]/20"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Large Monitor/Screen */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute top-[130px] left-1/2 -translate-x-1/2 w-[280px] h-[160px] bg-white rounded-2xl overflow-hidden border border-gray-200"
        style={{ 
          transformStyle: 'preserve-3d',
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.3)',
        }}
      >
        {/* macOS-style dots */}
        <div className="flex gap-2 p-4 bg-gray-100">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        </div>

        {/* Code Editor Content */}
        <div className="p-3 pt-2 overflow-hidden">
          <pre className="text-[8px] leading-tight">
            <code className="text-gray-700">
              {displayedCode.split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="text-gray-400 mr-3 select-none">{i + 1}</span>
                  <span>
                    {line.includes('function') && (
                      <>
                        <span className="text-purple-600">function</span>
                        <span className="text-orange-600">{line.substring(8)}</span>
                      </>
                    )}
                    {line.includes('const') && (
                      <>
                        <span className="text-purple-600">const</span>
                        <span className="text-blue-600">{line.substring(5, line.indexOf('='))}</span>
                        <span className="text-gray-700">=</span>
                        <span className="text-orange-600">{line.substring(line.indexOf('=') + 1)}</span>
                      </>
                    )}
                    {line.includes('return') && (
                      <>
                        <span className="text-pink-600">return</span>
                        <span className="text-orange-600">{line.substring(6)}</span>
                      </>
                    )}
                    {!line.includes('function') && !line.includes('const') && !line.includes('return') && (
                      <span className="text-gray-700">{line}</span>
                    )}
                  </span>
                </div>
              ))}
              {/* Blinking cursor */}
              <motion.span
                className="inline-block w-[2px] h-[10px] bg-purple-600 ml-[2px]"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </code>
          </pre>
        </div>
      </motion.div>

      {/* Connecting Lines - Desktop */}
      <motion.svg 
        className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" 
        style={{ zIndex: 20 }} 
        viewBox="0 0 450 440" 
        preserveAspectRatio="xMidYMid meet"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {/* Glow effect for lines */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Line from Brain icon to Main screen */}
        <path
          d="M 225 90 L 225 130"
          stroke="#3B82F6"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />

        {/* Curved line from main screen to Mobile icon */}
        <path
          d="M 225 295 Q 225 315, 115 340"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />
        
        {/* Straight line from main screen to PC icon */}
        <path
          d="M 225 295 L 225 340"
          stroke="#3B82F6"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />
        
        {/* Curved line from main screen to Web icon */}
        <path
          d="M 225 295 Q 225 315, 335 340"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />

        {/* Animated particle flowing from Brain to Main screen */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 1.5, 
            delay: 0.3,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="1.5s"
            repeatCount="indefinite"
            begin="0.3s"
            path="M 225 90 L 225 130"
            calcMode="linear"
          />
        </motion.circle>

        {/* Animated particle flowing through the line to Mobile */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 2, 
            delay: 0.8,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin="0.8s"
            path="M 225 295 Q 225 315, 115 340"
            calcMode="linear"
          />
        </motion.circle>

        {/* Animated particle flowing through the line to PC */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 2, 
            delay: 1.0,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin="1.0s"
            path="M 225 295 L 225 340"
            calcMode="linear"
          />
        </motion.circle>

        {/* Animated particle flowing through the line to Web */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 2, 
            delay: 1.2,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin="1.2s"
            path="M 225 295 Q 225 315, 335 340"
            calcMode="linear"
          />
        </motion.circle>
      </motion.svg>

      {/* Connecting Lines - Mobile */}
      <motion.svg 
        className="absolute inset-0 w-full h-full pointer-events-none md:hidden" 
        style={{ zIndex: 20 }} 
        viewBox="0 0 450 440" 
        preserveAspectRatio="xMidYMid meet"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {/* Glow effect for lines */}
        <defs>
          <filter id="glow-mobile">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <linearGradient id="lineGradientMobile" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Line from Brain icon to Main screen */}
        <path
          d="M 225 30 L 225 88"
          stroke="#3B82F6"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />

        {/* Curved line from main screen to Mobile icon */}
        <path
          d="M 225 320 Q 225 315, 115 400"
          stroke="url(#lineGradientMobile)"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />
        
        {/* Straight line from main screen to PC icon */}
        <path
          d="M 225 320 L 225 400"
          stroke="#3B82F6"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />
        
        {/* Curved line from main screen to Web icon */}
        <path
          d="M 225 320 Q 225 315, 335 400"
          stroke="url(#lineGradientMobile)"
          strokeWidth="3"
          fill="none"
          opacity="0.9"
        />

        {/* Animated particle flowing from Brain to Main screen */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 1.5, 
            delay: 0.3,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="1.5s"
            repeatCount="indefinite"
            begin="0.3s"
            path="M 225 30 L 225 88"
            calcMode="linear"
          />
        </motion.circle>

        {/* Animated particle flowing through the line to Mobile */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 2, 
            delay: 0.8,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin="0.8s"
            path="M 225 320 Q 225 315, 115 400"
            calcMode="linear"
          />
        </motion.circle>

        {/* Animated particle flowing through the line to PC */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 2, 
            delay: 1.0,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin="1.0s"
            path="M 225 320 L 225 400"
            calcMode="linear"
          />
        </motion.circle>

        {/* Animated particle flowing through the line to Web */}
        <motion.circle
          r="3"
          fill="#3B82F6"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
          }}
          transition={{ 
            duration: 2, 
            delay: 1.2,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin="1.2s"
            path="M 225 320 Q 225 315, 335 400"
            calcMode="linear"
          />
        </motion.circle>
      </motion.svg>

      {/* Phone Icon Box - Mobile */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        whileHover={{ y: -5, scale: 1.1 }}
        className="absolute top-[340px] left-[calc(50%-155px)] w-[90px] h-[90px] bg-white rounded-2xl flex items-center justify-center border-2 border-gray-200 hover:border-[#60A5FA]/50 transition-all"
        style={{ 
          zIndex: 15,
          transformStyle: 'preserve-3d',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 30px rgba(96, 165, 250, 0.2)',
        }}
      >
        <Smartphone className="w-10 h-10 text-[#60A5FA]" strokeWidth={1.5} />
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#60A5FA]/20 to-[#60A5FA]/20"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Monitor Icon Box - PC */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        whileHover={{ y: -5, scale: 1.1 }}
        className="absolute top-[340px] left-1/2 -translate-x-1/2 w-[90px] h-[90px] bg-white rounded-2xl flex items-center justify-center border-2 border-gray-200 hover:border-[#60A5FA]/50 transition-all"
        style={{ 
          zIndex: 15,
          transformStyle: 'preserve-3d',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 30px rgba(96, 165, 250, 0.2)',
        }}
      >
        <Monitor className="w-10 h-10 text-[#60A5FA]" strokeWidth={1.5} />
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#60A5FA]/20 to-[#60A5FA]/20"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
        />
      </motion.div>

      {/* Cloud Icon Box - Web */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        whileHover={{ y: -5, scale: 1.1 }}
        className="absolute top-[340px] left-[calc(50%+65px)] w-[90px] h-[90px] bg-white rounded-2xl flex items-center justify-center border-2 border-gray-200 hover:border-[#60A5FA]/50 transition-all"
        style={{ 
          zIndex: 15,
          transformStyle: 'preserve-3d',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 30px rgba(96, 165, 250, 0.2)',
        }}
      >
        <Cloud className="w-10 h-10 text-[#60A5FA]" strokeWidth={1.5} />
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#60A5FA]/20 to-[#60A5FA]/20"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
        />
      </motion.div>

      {/* Connection Point */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4, delay: 1.3 }}
        className="absolute top-[280px] md:top-[290px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#60A5FA] z-20"
        style={{ 
          transform: 'translateZ(40px)',
          transformStyle: 'preserve-3d',
          boxShadow: '0 10px 30px rgba(96, 165, 250, 0.6), 0 0 20px rgba(96, 165, 250, 0.4)',
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#60A5FA]"
          animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        />
      </motion.div>
    </div>
  );
}
