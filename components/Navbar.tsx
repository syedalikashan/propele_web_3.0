'use client';
import { Phone, Menu, X, Briefcase, Users, Mail, Sparkles, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
const propeleLogo = '/images/logo.png';

interface NavbarProps {
  isScrolled?: boolean;
}

export function Navbar({ isScrolled = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const scrollToTop = () => {
    const topSection = document.getElementById('top');
    if (topSection) {
      topSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const scrollToGetInTouch = () => {
    const getInTouchSection = document.getElementById('get-in-touch');
    if (getInTouchSection) {
      getInTouchSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      <style>{`
        @media (max-width: 767px) {
          .smart-solutions-text {
            font-size: 10px !important;
            text-align: left !important;
            transition: color 0.3s ease !important;
          }
          .smart-solutions-text.scrolled {
            color: #000000 !important;
          }
          .smart-solutions-container {
            align-items: flex-start !important;
            text-align: left !important;
          }
        }
        @media (min-width: 768px) {
          .smart-solutions-container {
            align-items: flex-start !important;
            text-align: left !important;
          }
          .smart-solutions-text {
            text-align: left !important;
          }
        }
      `}</style>
      <div 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 navbar-exclude-cursor ${
          isScrolled 
            ? 'bg-white/15 backdrop-blur-md border-b border-white/30 shadow-lg' 
            : ''
        }`}
      >
        <div className={`flex items-center justify-between px-8 transition-all duration-500 ${
          isScrolled ? 'py-4' : 'py-8'
        }`}>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-1 md:gap-1.5 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img 
              src={propeleLogo} 
              alt="Propele" 
              className="h-6 md:h-9 w-auto"
              loading="eager"
              fetchPriority="high"
            />
            <div className="flex flex-col leading-none smart-solutions-container">
              <div className={`uppercase tracking-wider smart-solutions-text ${isScrolled ? 'scrolled text-gray-900' : 'text-white'}`} style={{ fontSize: '14px', fontWeight: '400', letterSpacing: '0.05em' }}>
                Smart
              </div>
              <div className={`uppercase tracking-wider smart-solutions-text ${isScrolled ? 'scrolled text-gray-900' : 'text-white'}`} style={{ fontSize: '14px', fontWeight: '400', letterSpacing: '0.05em' }}>
                Solutions
              </div>
            </div>
          </button>
          
          {/* Desktop Navigation */}
          <div 
            className={`hidden md:flex rounded-2xl pl-5 pr-1 py-1 items-center gap-5 shadow-lg transition-all duration-300 ${
              isScrolled 
                ? 'bg-white/20 backdrop-blur-lg border border-white/30' 
                : 'bg-white'
            }`}
          >
            <button 
              onClick={scrollToServices}
              className="relative transition-all duration-300 uppercase tracking-wide group px-2 py-1 text-gray-800"
              style={{ fontSize: '10.8px' }}
            >
              <span className="relative z-10 group-hover:font-bold group-hover:tracking-wider transition-all duration-300">Services</span>
              <span className={`absolute left-0 right-0 bottom-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-all duration-300 origin-left rounded-full ${
                isScrolled ? 'bg-gradient-to-r from-[#60A5FA] to-[#3B82F6] shadow-[0_0_10px_rgba(96,165,250,0.5)]' : 'bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] shadow-[0_0_10px_rgba(59,130,246,0.4)]'
              }`}></span>
              <span className={`absolute inset-0 rounded-lg scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 ${
                isScrolled ? 'bg-white/5' : 'bg-gray-100/50'
              }`}></span>
            </button>
            <button 
              onClick={scrollToAbout}
              className="relative transition-all duration-300 uppercase tracking-wide group px-2 py-1 text-gray-800"
              style={{ fontSize: '10.8px' }}
            >
              <span className="relative z-10 group-hover:font-bold group-hover:tracking-wider transition-all duration-300">About</span>
              <span className={`absolute left-0 right-0 bottom-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-all duration-300 origin-left rounded-full ${
                isScrolled ? 'bg-gradient-to-r from-[#60A5FA] to-[#3B82F6] shadow-[0_0_10px_rgba(96,165,250,0.5)]' : 'bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] shadow-[0_0_10px_rgba(59,130,246,0.4)]'
              }`}></span>
              <span className={`absolute inset-0 rounded-lg scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 ${
                isScrolled ? 'bg-white/5' : 'bg-gray-100/50'
              }`}></span>
            </button>
            <button 
              onClick={scrollToGetInTouch}
              className="relative transition-all duration-300 uppercase tracking-wide group px-2 py-1 text-gray-800"
              style={{ fontSize: '10.8px' }}
            >
              <span className="relative z-10 group-hover:font-bold group-hover:tracking-wider transition-all duration-300">Get in Touch</span>
              <span className={`absolute left-0 right-0 bottom-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-all duration-300 origin-left rounded-full ${
                isScrolled ? 'bg-gradient-to-r from-[#60A5FA] to-[#3B82F6] shadow-[0_0_10px_rgba(96,165,250,0.5)]' : 'bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] shadow-[0_0_10px_rgba(59,130,246,0.4)]'
              }`}></span>
              <span className={`absolute inset-0 rounded-lg scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 ${
                isScrolled ? 'bg-white/5' : 'bg-gray-100/50'
              }`}></span>
            </button>
            <a 
              href="tel:+5197831435" 
              className="bg-[#60A5FA] hover:bg-[#4B91F7] border-2 border-[#3B82F6] p-4 rounded-xl transition-colors inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 text-[#3B82F6] scale-x-[-1]" strokeWidth={2.5} fill="white" />
            </a>
          </div>

          {/* Mobile Navigation */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden bg-white/20 backdrop-blur-lg border border-white/30 p-3 rounded-xl relative overflow-hidden group"
          >
            <AnimatePresence mode="wait">
              {!isOpen ? (
                <motion.div
                  key="menu"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="close"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6 text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Modern Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] md:hidden"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-[85vw] max-w-[380px] z-[100] md:hidden overflow-y-auto shadow-2xl"
              style={{
                background: 'linear-gradient(to bottom, #60A5FA 0%, #FFFFFF 100%)'
              }}
            >
              {/* Decorative Background Elements */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="absolute -top-20 -right-20 w-64 h-64 bg-[#60A5FA] rounded-full blur-3xl"
                />
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.05 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="absolute top-1/2 -left-32 w-80 h-80 bg-white rounded-full blur-3xl"
                />
                
                {/* Animated grid pattern */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(96, 165, 250, 0.15) 1px, transparent 0)',
                  backgroundSize: '40px 40px'
                }} />
              </div>

              {/* Content */}
              <div className="relative z-10 min-h-full flex flex-col p-8">
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mb-12"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-5 h-5 text-white" />
                    <h2 className="text-white uppercase tracking-wider" style={{ fontSize: '14px' }}>Navigation</h2>
                  </div>
                  <p className="text-white/70" style={{ fontSize: '12px' }}>Explore our services and offerings</p>
                </motion.div>

                {/* Navigation Items */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Services */}
                  <motion.button
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                    onClick={scrollToServices}
                    onMouseEnter={() => setHoveredItem('services')}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-left overflow-hidden transition-all duration-300 hover:bg-white/20 hover:border-[#60A5FA]/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.3)]"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#60A5FA]/20 to-[#3B82F6]/20 flex items-center justify-center border border-[#60A5FA]/30 group-hover:scale-110 transition-transform duration-300">
                          <Briefcase className="w-6 h-6 text-[#60A5FA]" strokeWidth={1.5} />
                        </div>
                        <div>
                          <div className="text-white/60 mb-1" style={{ fontSize: '10px' }}>01</div>
                          <div className="text-white group-hover:text-[#60A5FA] transition-colors" style={{ fontSize: '18px' }}>Services</div>
                        </div>
                      </div>
                      <motion.div
                        animate={{ x: hoveredItem === 'services' ? 5 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5 text-[#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#60A5FA]/10 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: hoveredItem === 'services' ? '0%' : '-100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>

                  {/* About */}
                  <motion.button
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    onClick={scrollToAbout}
                    onMouseEnter={() => setHoveredItem('about')}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-left overflow-hidden transition-all duration-300 hover:bg-white/20 hover:border-[#60A5FA]/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.3)]"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#60A5FA]/20 to-[#3B82F6]/20 flex items-center justify-center border border-[#60A5FA]/30 group-hover:scale-110 transition-transform duration-300">
                          <Users className="w-6 h-6 text-[#60A5FA]" strokeWidth={1.5} />
                        </div>
                        <div>
                          <div className="text-white/60 mb-1" style={{ fontSize: '10px' }}>02</div>
                          <div className="text-white group-hover:text-[#60A5FA] transition-colors" style={{ fontSize: '18px' }}>About</div>
                        </div>
                      </div>
                      <motion.div
                        animate={{ x: hoveredItem === 'about' ? 5 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5 text-[#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#60A5FA]/10 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: hoveredItem === 'about' ? '0%' : '-100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>

                  {/* Get in Touch */}
                  <motion.button
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25, type: 'spring', stiffness: 200 }}
                    onClick={scrollToGetInTouch}
                    onMouseEnter={() => setHoveredItem('contact')}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-left overflow-hidden transition-all duration-300 hover:bg-white/20 hover:border-[#60A5FA]/50 hover:shadow-[0_0_20px_rgba(96,165,250,0.3)]"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#60A5FA]/20 to-[#3B82F6]/20 flex items-center justify-center border border-[#60A5FA]/30 group-hover:scale-110 transition-transform duration-300">
                          <Mail className="w-6 h-6 text-[#60A5FA]" strokeWidth={1.5} />
                        </div>
                        <div>
                          <div className="text-white/60 mb-1" style={{ fontSize: '10px' }}>03</div>
                          <div className="text-white group-hover:text-[#60A5FA] transition-colors" style={{ fontSize: '18px' }}>Get in Touch</div>
                        </div>
                      </div>
                      <motion.div
                        animate={{ x: hoveredItem === 'contact' ? 5 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5 text-[#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#60A5FA]/10 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: hoveredItem === 'contact' ? '0%' : '-100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </div>

                {/* Call to Action */}
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  href="tel:+5197831435"
                  className="relative group bg-gradient-to-r from-[#60A5FA] to-[#3B82F6] p-6 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(96,165,250,0.5)] transition-all duration-300"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                        <Phone className="w-6 h-6 text-white scale-x-[-1]" strokeWidth={2} />
                      </div>
                      <div>
                        <div className="text-white/70 mb-1" style={{ fontSize: '10px' }}>Get quote</div>
                        <div className="text-white" style={{ fontSize: '18px' }}>Call Us Now</div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                  </div>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />
                </motion.a>

                {/* Footer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-6 pt-6 border-t border-white/20"
                >
                  <p className="text-white/70 text-center" style={{ fontSize: '10px' }}>
                    © 2023 Propele Smart Solutions
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
