'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
const textureImage = '/images/texture.png';

export function About() {
  const [cardTransforms, setCardTransforms] = useState<{ [key: string]: string }>({});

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
      [cardId]: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    }));
  };

  const handleMouseLeave = (cardId: string) => {
    setCardTransforms(prev => ({
      ...prev,
      [cardId]: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    }));
  };

  return (
    <section 
      className="relative min-h-screen flex flex-col items-center justify-center px-8 py-20 services-exclude-cursor overflow-hidden"
      id="about"
      style={{
        background: 'linear-gradient(to bottom, #60A5FA 0%, #FFFFFF 100%)',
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
          .about-heading {
            color: #ffffff !important;
          }
          .about-text {
            color: #ffffff !important;
          }
          .clients-heading {
            color: #ffffff !important;
          }
        }
        @media (min-width: 768px) {
          .about-heading {
            color: #ffffff !important;
          }
          .about-text {
            color: #ffffff !important;
          }
          .clients-heading {
            color: #ffffff !important;
          }
        }
      `}</style>
      <div className="max-w-7xl w-full relative z-10">
        {/* About Section */}
        <motion.div
          className="mb-8 md:mb-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-gray-900 uppercase inline-block relative section-heading about-heading" style={{ fontSize: '40px', fontWeight: '700', letterSpacing: '0.05em' }}>
            ABOUT PROPELE
            <div className="absolute left-1/2 -translate-x-1/2 mt-2" style={{ width: '60%', height: '3px', background: 'linear-gradient(to right, transparent, #60A5FA, transparent)' }}></div>
          </h2>
          <p className="about-text text-gray-700 max-w-3xl mx-auto mt-4 md:mt-8" style={{ fontSize: '18px', lineHeight: '1.6' }}>
            We're a team of passionate developers who believe that great software should be both powerful and delightful to use. Our cartoon-inspired approach brings creativity and fun to serious software development.
          </p>
        </motion.div>

        {/* Testimonials Section */}
        <div>
          <motion.h3
            className="text-gray-900 mb-4 md:mb-12 clients-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            What Our Clients Say
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {/* Testimonial 1 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            >
              <div
                className="bg-white rounded-lg shadow-lg p-4 md:p-8 h-full"
                style={{
                  transform: cardTransforms['testimonial1'] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                  transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                  transformStyle: 'preserve-3d',
                }}
                onMouseMove={(e) => handleMouseMove(e, 'testimonial1')}
                onMouseLeave={() => handleMouseLeave('testimonial1')}
              >
                <Quote className="w-6 h-6 md:w-10 md:h-10 text-[#60A5FA] mb-3 md:mb-6" />
                <p className="text-gray-700 mb-3 md:mb-6 text-sm md:text-lg" style={{ lineHeight: '1.6' }}>
                  They're not just technology partners now, they've became a part of our organization
                </p>
                <div>
                  <p className="text-gray-900 text-sm md:text-base">AbulHasan</p>
                  <p className="text-gray-600 text-xs md:text-sm">CTO, Azwaaja</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            >
              <div
                className="bg-white rounded-lg shadow-lg p-4 md:p-8 h-full"
                style={{
                  transform: cardTransforms['testimonial2'] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                  transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                  transformStyle: 'preserve-3d',
                }}
                onMouseMove={(e) => handleMouseMove(e, 'testimonial2')}
                onMouseLeave={() => handleMouseLeave('testimonial2')}
              >
                <Quote className="w-6 h-6 md:w-10 md:h-10 text-[#60A5FA] mb-3 md:mb-6" />
                <p className="text-gray-700 mb-3 md:mb-6 text-sm md:text-lg" style={{ lineHeight: '1.6' }}>
                  They transformed our outdated system into a modern masterpiece!
                </p>
                <div>
                  <p className="text-gray-900 text-sm md:text-base">Mohadissa</p>
                  <p className="text-gray-600 text-xs md:text-sm">CEO, Wall Blooms</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
