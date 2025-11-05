'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
const textureImage = '/images/texture.png';

export function GetInTouch() {
  const [cardTransforms, setCardTransforms] = useState<{ [key: string]: string }>({});
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardId: string) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setCardTransforms(prev => ({
      ...prev,
      [cardId]: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
    }));
  };

  const handleMouseLeave = (cardId: string) => {
    setCardTransforms(prev => ({
      ...prev,
      [cardId]: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    }));
    setHoveredCard(null);
  };

  const handleMouseEnter = (cardId: string) => {
    setHoveredCard(cardId);
  };

  const contactInfo = [
    {
      id: 'email',
      icon: Mail,
      title: 'Email',
      content: 'info@propele.ca',
      link: 'mailto:info@propele.ca',
      colors: {
        from: '#60A5FA',
        to: '#60A5FA',
        glow: 'rgba(96, 165, 250, 0.5)'
      }
    },
    {
      id: 'phone',
      icon: Phone,
      title: 'Phone',
      content: '+519-783-1435',
      link: 'tel:+5197831435',
      colors: {
        from: '#60A5FA',
        to: '#60A5FA',
        glow: 'rgba(96, 165, 250, 0.5)'
      }
    },
    {
      id: 'location',
      icon: MapPin,
      title: 'Location',
      content: 'Toronto, Canada',
      link: null,
      colors: {
        from: '#60A5FA',
        to: '#60A5FA',
        glow: 'rgba(96, 165, 250, 0.5)'
      }
    }
  ];

  return (
    <section 
      className="relative min-h-screen flex flex-col items-center justify-center px-8 pt-20 services-exclude-cursor overflow-hidden"
      id="contact"
      style={{
        background: 'linear-gradient(to bottom, #FFFFFF 0%, #60A5FA 100%)',
        paddingBottom: '28px',
      }}
    >
      {/* Texture overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${textureImage})`,
          backgroundRepeat: 'repeat',
          backgroundSize: 'auto',
          opacity: 0.3,
          mixBlendMode: 'overlay',
        }}
      />

      <style>{`
        @media (max-width: 767px) {
          .section-heading {
            font-size: 28px !important;
          }
        }
      `}</style>
      <div className="max-w-7xl w-full relative z-10">
        {/* Section Title */}
        <motion.div
          className="mb-6 md:mb-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-gray-900 uppercase inline-block relative section-heading" style={{ fontSize: '40px', fontWeight: '700', letterSpacing: '0.05em' }}>
            GET IN TOUCH
            <div className="absolute left-1/2 -translate-x-1/2 mt-2" style={{ width: '60%', height: '3px', background: 'linear-gradient(to right, transparent, #60A5FA, transparent)' }}></div>
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto mt-3 md:mt-8 text-sm md:text-lg" style={{ lineHeight: '1.6' }}>
            Ready to start your project? We'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredCard === item.id;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              >
                <div
                  className="rounded-lg shadow-lg p-4 md:p-8 h-full flex flex-col items-center text-center relative overflow-hidden cursor-pointer"
                  style={{
                    background: isHovered 
                      ? `radial-gradient(circle at 50% 50%, ${item.colors.from}E6 0%, ${item.colors.from}D9 25%, ${item.colors.from}CC 45%, ${item.colors.from}A3 65%, ${item.colors.from}66 80%, ${item.colors.from}33 90%, ${item.colors.from}1A 100%)`
                      : '#FFFFFF',
                    border: isHovered
                      ? `2px solid ${item.colors.from}`
                      : '1px solid rgba(96, 165, 250, 0.2)',
                    transform: cardTransforms[item.id] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                    transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
                    transformStyle: 'preserve-3d',
                  }}
                  onMouseMove={(e) => handleMouseMove(e, item.id)}
                  onMouseLeave={() => handleMouseLeave(item.id)}
                  onMouseEnter={() => handleMouseEnter(item.id)}
                  onClick={() => item.link && window.open(item.link, '_self')}
                >
                  {/* Additional radial glow overlay for depth */}
                  {isHovered && (
                    <div 
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${item.colors.from}30 0%, transparent 60%)`,
                        animation: 'pulse 2s ease-in-out infinite',
                      }}
                    />
                  )}
                  
                  <div 
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-3 md:mb-6 relative z-10 transition-all duration-500"
                    style={{
                      background: isHovered ? '#FFFFFF' : 'rgba(96, 165, 250, 0.1)',
                      boxShadow: isHovered ? '0 0 20px rgba(255, 255, 255, 0.5)' : 'none',
                    }}
                  >
                    <Icon 
                      className="w-6 h-6 md:w-8 md:h-8 transition-all duration-500"
                      style={{
                        color: isHovered ? '#60A5FA' : '#60A5FA',
                        filter: isHovered ? 'drop-shadow(0 0 8px rgba(96,165,250,0.8))' : 'none',
                      }}
                    />
                  </div>
                  <h3 
                    className="mb-2 md:mb-3 relative z-10 transition-all duration-500 text-base md:text-xl"
                    style={{
                      color: isHovered ? '#FFFFFF' : '#111827',
                      textShadow: 'none',
                    }}
                  >{item.title}</h3>
                  {item.link ? (
                    <a 
                      href={item.link}
                      className="hover:opacity-80 transition-all duration-500 relative z-10 text-sm md:text-xl"
                      style={{ 
                        color: isHovered ? '#FFFFFF' : '#374151',
                        textShadow: 'none',
                      }}
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p 
                      className="relative z-10 transition-all duration-500 text-sm md:text-xl" 
                      style={{ 
                        color: isHovered ? '#FFFFFF' : '#374151',
                        textShadow: 'none',
                      }}
                    >
                      {item.content}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Copyright Text */}
        <div className="text-center mt-8 md:mt-16">
          <p className="text-black mb-4" style={{ fontSize: '14px' }}>
            38 Forest Manor Road, suite 302, North York, ON M2J 0H4
          </p>
          <p className="text-black" style={{ fontSize: '17px' }}>
            © 2023 Propele Smart Solutions
          </p>
        </div>
      </div>
    </section>
  );
}
