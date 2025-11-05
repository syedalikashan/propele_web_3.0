'use client';
import { Lightbulb, Palette, Code, Wrench, TrendingUp, ArrowRight, Globe, Smartphone, Brain, Cloud } from 'lucide-react';
import { useState } from 'react';
const textureImage = '/images/texture.png';
import { motion } from 'framer-motion';

interface ServicesProps {
  onNavigateToIdeation: () => void;
  onNavigateToDesign: () => void;
  onNavigateToDevelopment: () => void;
  onNavigateToMaintenance: () => void;
  onNavigateToScaling: () => void;
}

const services = [
  {
    number: "01",
    title: "Ideation",
    description: "Rapid prototyping, research & development, user research & testing",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Design",
    description: "Product design, UX & UI design, design system development",
    icon: Palette,
  },
  {
    number: "03",
    title: "Development",
    description: "Web development, mobile development, AI & GenAI, MVPs, cloud",
    icon: Code,
  },
  {
    number: "04",
    title: "Maintenance",
    description: "Quality assurance, product updates, software maintenance",
    icon: Wrench,
  },
  {
    number: "05",
    title: "Scaling",
    description: "Product strategy & expansion, continuous discovery, automation & optimization",
    icon: TrendingUp,
  },
];

export function Services({ onNavigateToIdeation, onNavigateToDesign, onNavigateToDevelopment, onNavigateToMaintenance, onNavigateToScaling }: ServicesProps) {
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
      className="relative min-h-screen flex items-end px-8 overflow-hidden services-exclude-cursor"
      style={{
        background: 'linear-gradient(to bottom, #FFFFFF 0%, #60A5FA 100%)',
        paddingTop: '80px',
        paddingBottom: '15px',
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
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 uppercase inline-block relative section-heading" style={{ fontSize: '40px', fontWeight: '700', letterSpacing: '0.05em' }}>
            WHAT WE OFFER
            <div className="absolute left-1/2 -translate-x-1/2 mt-2" style={{ width: '60%', height: '3px', background: 'linear-gradient(to right, transparent, #60A5FA, transparent)' }}></div>
          </h2>
        </div>
        <div 
          className="flex flex-row flex-wrap md:grid gap-x-2 gap-y-1 md:gap-4"
          style={{
            gridTemplateColumns: 'repeat(10, 1fr)',
            gridTemplateRows: 'repeat(10, minmax(0, 1fr))',
            height: '70vh',
            maxHeight: '700px',
          }}
        >
          {/* Ideation - 4x3 top left */}
          <motion.div 
            className="w-[40%] md:w-auto h-40 md:h-auto"
            style={{
              gridColumn: '1 / 5',
              gridRow: '1 / 4',
            }}
            initial={{ opacity: 0, x: -100, y: -100 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <div
              className="bg-white rounded-lg p-4 flex flex-col items-center md:items-start overflow-hidden h-full relative cursor-pointer"
              style={{
                transform: cardTransforms['ideation'] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={(e) => handleMouseMove(e, 'ideation')}
              onMouseLeave={() => handleMouseLeave('ideation')}
              onClick={onNavigateToIdeation}
            >
              {/* Bookmark Triangle */}
              <div 
                className="absolute top-0 right-0"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '40px solid transparent',
                  borderTop: '40px solid #60A5FA',
                }}
              />
              <div className="flex flex-col md:flex-row items-center mb-1 md:mb-3" style={{ gap: '20px' }}>
              <div className="flex-shrink-0 flex items-center justify-center rounded-lg bg-[#60A5FA]/10" style={{ width: '60px', height: '60px' }}>
                {(() => {
                  const Icon = services[0].icon;
                  return <Icon className="w-8 h-8 text-[#60A5FA]" strokeWidth={1.5} />;
                })()}
              </div>
              <div className="flex items-center">
                <span className="hidden md:inline text-[#60A5FA] mr-2" style={{ fontSize: '14px', fontWeight: '400' }}>
                  {services[0].number}
                </span>
                <span className="text-gray-900" style={{ fontSize: '24px', fontWeight: '700' }}>
                  {services[0].title}
                </span>
              </div>
            </div>
            <p className="hidden md:block text-gray-600 mb-4" style={{ fontSize: '12px', fontWeight: '400', lineHeight: '1.5' }}>
              {services[0].description}
            </p>
            <button 
              onClick={onNavigateToIdeation}
              className="flex items-center justify-center mt-auto ml-auto hover:opacity-80 transition-opacity"
            >
              <ArrowRight className="w-6 h-6 md:w-6 md:h-6 w-5 h-5 text-[#60A5FA]" />
            </button>
            </div>
          </motion.div>

          {/* Design - 3x6 */}
          <motion.div 
            className="w-[calc(60%-0.5rem)] md:w-auto h-40 md:h-auto"
            style={{
              gridColumn: '5 / 11',
              gridRow: '1 / 4',
            }}
            initial={{ opacity: 0, x: 100, y: -100 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <div
              className="bg-white rounded-lg p-4 flex flex-col items-center md:items-start overflow-hidden h-full relative cursor-pointer"
              style={{
                transform: cardTransforms['design'] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={(e) => handleMouseMove(e, 'design')}
              onMouseLeave={() => handleMouseLeave('design')}
              onClick={onNavigateToDesign}
            >
              {/* Bookmark Triangle */}
              <div 
                className="absolute top-0 right-0"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '40px solid transparent',
                  borderTop: '40px solid #60A5FA',
                }}
              />
              <div className="flex flex-col md:flex-row items-center mb-1 md:mb-3" style={{ gap: '20px' }}>
              <div className="flex-shrink-0 flex items-center justify-center rounded-lg bg-[#60A5FA]/10" style={{ width: '60px', height: '60px' }}>
                {(() => {
                  const Icon = services[1].icon;
                  return <Icon className="w-8 h-8 text-[#60A5FA]" strokeWidth={1.5} />;
                })()}
              </div>
              <div className="flex items-center">
                <span className="hidden md:inline text-[#60A5FA] mr-2" style={{ fontSize: '14px', fontWeight: '400' }}>
                  {services[1].number}
                </span>
                <span className="text-gray-900" style={{ fontSize: '24px', fontWeight: '700' }}>
                  {services[1].title}
                </span>
              </div>
            </div>
            <p className="hidden md:block text-gray-600 mb-4" style={{ fontSize: '12px', fontWeight: '400', lineHeight: '1.5' }}>
              {services[1].description}
            </p>
            <button 
              onClick={onNavigateToDesign}
              className="flex items-center justify-center mt-auto ml-auto hover:opacity-80 transition-opacity"
            >
              <ArrowRight className="w-6 h-6 md:w-6 md:h-6 w-5 h-5 text-[#60A5FA]" />
            </button>
            </div>
          </motion.div>

          {/* Development - Extended to near Maintenance */}
          <motion.div 
            className="w-full md:w-auto h-40 md:h-auto"
            style={{
              gridColumn: '1 / 7',
              gridRow: '4 / 11',
            }}
            initial={{ opacity: 0, x: -100, y: 100 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <div
              className="bg-white rounded-lg p-4 flex flex-col items-center md:items-start overflow-hidden h-full relative cursor-pointer -mt-3 md:mt-0"
              style={{
                transform: cardTransforms['development'] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={(e) => handleMouseMove(e, 'development')}
              onMouseLeave={() => handleMouseLeave('development')}
              onClick={onNavigateToDevelopment}
            >
              {/* Bookmark Triangle */}
              <div 
                className="absolute top-0 right-0"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '40px solid transparent',
                  borderTop: '40px solid #60A5FA',
                }}
              />
              <div className="flex flex-col md:flex-row items-center mb-1 md:mb-3" style={{ gap: '20px' }}>
              <div className="flex-shrink-0 flex items-center justify-center rounded-lg bg-[#60A5FA]/10" style={{ width: '60px', height: '60px' }}>
                {(() => {
                  const Icon = services[2].icon;
                  return <Icon className="w-8 h-8 text-[#60A5FA]" strokeWidth={1.5} />;
                })()}
              </div>
              <div className="flex items-center">
                <span className="hidden md:inline text-[#60A5FA] mr-2" style={{ fontSize: '14px', fontWeight: '400' }}>
                  {services[2].number}
                </span>
                <span className="text-gray-900" style={{ fontSize: '24px', fontWeight: '700' }}>
                  {services[2].title}
                </span>
              </div>
            </div>
            <p className="hidden md:block text-gray-600 mb-4" style={{ fontSize: '12px', fontWeight: '400', lineHeight: '1.5' }}>
              {services[2].description}
            </p>
            
            {/* Development Icons */}
            <div className="hidden md:grid grid-cols-4 gap-3 mb-4 w-full">
              <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg aspect-square">
                <div className="flex items-center justify-center rounded-lg bg-[#60A5FA]/10 mb-3" style={{ width: '40px', height: '40px' }}>
                  <Smartphone className="text-[#60A5FA]" strokeWidth={1.5} style={{ width: '34px', height: '34px' }} />
                </div>
                <span className="text-gray-900 text-center" style={{ fontSize: '10px', fontWeight: '600', lineHeight: '1.3' }}>Mobile Applications & Websites</span>
              </div>
              <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg aspect-square">
                <div className="flex items-center justify-center rounded-lg bg-[#60A5FA]/10 mb-3" style={{ width: '40px', height: '40px' }}>
                  <Brain className="text-[#60A5FA]" strokeWidth={1.5} style={{ width: '34px', height: '34px' }} />
                </div>
                <span className="text-gray-900 text-center" style={{ fontSize: '10px', fontWeight: '600', lineHeight: '1.3' }}>AI, ML & Data Solutions</span>
              </div>
              <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg aspect-square">
                <div className="flex items-center justify-center rounded-lg bg-[#60A5FA]/10 mb-3" style={{ width: '40px', height: '40px' }}>
                  <Cloud className="text-[#60A5FA]" strokeWidth={1.5} style={{ width: '34px', height: '34px' }} />
                </div>
                <span className="text-gray-900 text-center" style={{ fontSize: '10px', fontWeight: '600', lineHeight: '1.3' }}>Cloud Infrastructure & DevOps</span>
              </div>
              <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg aspect-square">
                <div className="flex items-center justify-center rounded-lg bg-[#60A5FA]/10 mb-3" style={{ width: '40px', height: '40px' }}>
                  <Code className="text-[#60A5FA]" strokeWidth={1.5} style={{ width: '34px', height: '34px' }} />
                </div>
                <span className="text-gray-900 text-center" style={{ fontSize: '10px', fontWeight: '600', lineHeight: '1.3' }}>Custom Software Development</span>
              </div>
            </div>
            
            <button 
              onClick={onNavigateToDevelopment}
              className="flex items-center justify-center mt-auto ml-auto hover:opacity-80 transition-opacity"
            >
              <ArrowRight className="w-6 h-6 md:w-6 md:h-6 w-5 h-5 text-[#60A5FA]" />
            </button>
            </div>
          </motion.div>

          {/* Maintenance - 3x4 */}
          <motion.div 
            className="w-[55%] md:w-auto h-40 md:h-auto"
            style={{
              gridColumn: '7 / 11',
              gridRow: '4 / 7',
            }}
            initial={{ opacity: 0, x: 100, y: 0 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <div
              className="bg-white rounded-lg p-4 flex flex-col items-center md:items-start overflow-hidden h-full relative cursor-pointer -mt-3 md:mt-0"
              style={{
                transform: cardTransforms['maintenance'] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={(e) => handleMouseMove(e, 'maintenance')}
              onMouseLeave={() => handleMouseLeave('maintenance')}
              onClick={onNavigateToMaintenance}
            >
              {/* Bookmark Triangle */}
              <div 
                className="absolute top-0 right-0"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '40px solid transparent',
                  borderTop: '40px solid #60A5FA',
                }}
              />
              <div className="flex flex-col md:flex-row items-center mb-1 md:mb-3" style={{ gap: '20px' }}>
              <div className="flex-shrink-0 flex items-center justify-center rounded-lg bg-[#60A5FA]/10" style={{ width: '60px', height: '60px' }}>
                {(() => {
                  const Icon = services[3].icon;
                  return <Icon className="w-8 h-8 text-[#60A5FA]" strokeWidth={1.5} />;
                })()}
              </div>
              <div className="flex items-center">
                <span className="hidden md:inline text-[#60A5FA] mr-2" style={{ fontSize: '14px', fontWeight: '400' }}>
                  {services[3].number}
                </span>
                <span className="text-gray-900" style={{ fontSize: '24px', fontWeight: '700' }}>
                  {services[3].title}
                </span>
              </div>
            </div>
            <p className="hidden md:block text-gray-600 mb-4" style={{ fontSize: '12px', fontWeight: '400', lineHeight: '1.5' }}>
              {services[3].description}
            </p>
            <button 
              onClick={onNavigateToMaintenance}
              className="flex items-center justify-center mt-auto ml-auto hover:opacity-80 transition-opacity"
            >
              <ArrowRight className="w-6 h-6 md:w-6 md:h-6 w-5 h-5 text-[#60A5FA]" />
            </button>
            </div>
          </motion.div>

          {/* Scaling - 4x4 */}
          <motion.div 
            className="w-[calc(45%-0.5rem)] md:w-auto h-40 md:h-auto"
            style={{
              gridColumn: '7 / 11',
              gridRow: '7 / 11',
            }}
            initial={{ opacity: 0, x: 100, y: 100 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            <div
              className="bg-white rounded-lg p-4 flex flex-col items-center md:items-start overflow-hidden h-full relative cursor-pointer -mt-3 md:mt-0"
              style={{
                transform: cardTransforms['scaling'] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={(e) => handleMouseMove(e, 'scaling')}
              onMouseLeave={() => handleMouseLeave('scaling')}
              onClick={onNavigateToScaling}
            >
              {/* Bookmark Triangle */}
              <div 
                className="absolute top-0 right-0"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '40px solid transparent',
                  borderTop: '40px solid #60A5FA',
                }}
              />
              <div className="flex flex-col md:flex-row items-center mb-1 md:mb-3" style={{ gap: '20px' }}>
              <div className="flex-shrink-0 flex items-center justify-center rounded-lg bg-[#60A5FA]/10" style={{ width: '60px', height: '60px' }}>
                {(() => {
                  const Icon = services[4].icon;
                  return <Icon className="w-8 h-8 text-[#60A5FA]" strokeWidth={1.5} />;
                })()}
              </div>
              <div className="flex items-center">
                <span className="hidden md:inline text-[#60A5FA] mr-2" style={{ fontSize: '14px', fontWeight: '400' }}>
                  {services[4].number}
                </span>
                <span className="text-gray-900" style={{ fontSize: '24px', fontWeight: '700' }}>
                  {services[4].title}
                </span>
              </div>
            </div>
            <p className="hidden md:block text-gray-600 mb-4" style={{ fontSize: '12px', fontWeight: '400', lineHeight: '1.5' }}>
              {services[4].description}
            </p>
            <button 
              onClick={onNavigateToScaling}
              className="flex items-center justify-center mt-auto ml-auto hover:opacity-80 transition-opacity"
            >
              <ArrowRight className="w-6 h-6 md:w-6 md:h-6 w-5 h-5 text-[#60A5FA]" />
            </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
