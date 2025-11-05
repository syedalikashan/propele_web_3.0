'use client';

import { useState, useEffect } from 'react';
const textureImage = '/images/texture.png';
import { CursorCircle } from '@/components/CursorCircle';
import { Navbar } from '@/components/Navbar';
import { Services } from '@/components/Services';
import { About } from '@/components/About';
import { GetInTouch } from '@/components/GetInTouch';
import { IdeationPage } from '@/components/IdeationPage';
import { DesignPage } from '@/components/DesignPage';
import { DevelopmentPage } from '@/components/DevelopmentPage';
import { MaintenancePage } from '@/components/MaintenancePage';
import { ScalingPage } from '@/components/ScalingPage';
import dynamic from 'next/dynamic';

const AnimatedDiagram = dynamic(() => import('@/components/AnimatedDiagram').then(mod => ({ default: mod.AnimatedDiagram })), {
  loading: () => <div className="w-full h-[440px] flex items-center justify-center"><div className="animate-pulse text-gray-400">Loading...</div></div>,
  ssr: false
});

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [relativeMousePosition, setRelativeMousePosition] = useState({ x: 0, y: 0 });
  const [isHoveringText, setIsHoveringText] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'ideation' | 'design' | 'development' | 'maintenance' | 'scaling'>('home');
  const [heroTransform, setHeroTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return (
    <>
      <style>{`
        @keyframes dashMove {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -130;
          }
        }
        .dash-animation {
          animation: dashMove 4.5s linear infinite;
        }
        @keyframes slideInFromLeft {
          0% {
            transform: translateX(-500px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideInFromRight {
          0% {
            transform: translateX(500px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .slide-left {
          animation: slideInFromLeft 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .slide-right {
          animation: slideInFromRight 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .dash-slide-left {
          animation: dashMove 4.5s linear infinite, slideInFromLeft 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .dash-slide-right {
          animation: dashMove 4.5s linear infinite, slideInFromRight 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
      
      <Navbar isScrolled={isScrolled} />
      <CursorCircle />
      
      {currentPage === 'ideation' ? (
        <IdeationPage onBack={() => {
          setCurrentPage('home');
          setTimeout(() => {
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
              servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }} />
      ) : currentPage === 'design' ? (
        <DesignPage onBack={() => {
          setCurrentPage('home');
          setTimeout(() => {
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
              servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }} />
      ) : currentPage === 'development' ? (
        <DevelopmentPage onBack={() => {
          setCurrentPage('home');
          setTimeout(() => {
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
              servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }} />
      ) : currentPage === 'maintenance' ? (
        <MaintenancePage onBack={() => {
          setCurrentPage('home');
          setTimeout(() => {
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
              servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }} />
      ) : currentPage === 'scaling' ? (
        <ScalingPage onBack={() => {
          setCurrentPage('home');
          setTimeout(() => {
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
              servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }} />
      ) : (
        <div 
          style={{
            height: '100vh',
            overflowY: 'scroll',
            scrollSnapType: 'y mandatory',
          }}
          onScroll={(e) => {
            const scrollTop = (e.target as HTMLDivElement).scrollTop;
            setIsScrolled(scrollTop > 10);
          }}
        >
          {/* Hero Section */}
          <div 
        id="top"
        className="h-screen relative overflow-hidden"
        style={{
          background: 'linear-gradient(to bottom, #60A5FA 0%, #FFFFFF 100%)',
          scrollSnapAlign: 'start',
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

        {/* Circle with light blue color - smooth fade from center to edges - Right side */}
        <div 
          className="absolute rounded-full z-0"
          style={{
            background: 'radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, rgba(96, 165, 250, 0.3) 40%, rgba(96, 165, 250, 0) 70%)',
            width: '460px',
            height: '460px',
            top: '20%',
            left: '85%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Overlay from bottom to top using white - covers 50% of screen */}
        <div 
          className="absolute bottom-0 left-0 right-0 z-0"
          style={{
            height: '50vh',
            background: 'linear-gradient(to top, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)',
          }}
        />

        {/* Main content container with flex layout */}
        <div className="absolute inset-0 z-10 px-8 w-full">
          <div className="relative h-full w-full max-w-7xl mx-auto">
            {/* Left side - Text (center left) */}
            <div className="absolute left-0 top-[8%] md:top-[35%] translate-y-0 md:-translate-y-1/2">
            {/* Hero text container for hover detection */}
            <div 
              className="relative hero-text-area scale-50 md:scale-100 origin-left mt-2 md:mt-0"
              onMouseEnter={() => setIsHoveringText(true)}
              onMouseLeave={() => {
                setIsHoveringText(false);
                setHeroTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                setMousePosition({ x: e.clientX, y: e.clientY });
                setRelativeMousePosition({ x, y });
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;
                setHeroTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
              }}
            >
              {/* Hollow text with dashed animation - base layer */}
              <div 
                className="relative pointer-events-none"
                style={{
                  transform: heroTransform,
                  transition: 'transform 0.1s ease-out',
                  transformStyle: 'preserve-3d',
                }}
              >
                <svg 
                  width="752"
                  height="238"
                  viewBox="0 0 752 238" 
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMinYMid meet"
                  style={{ opacity: 0.8 }}
                >
              {/* Thin border base layer */}
              <text
                x="0"
                y="44"
                textAnchor="start"
                className="slide-left"
                style={{
                  fontSize: '52.5px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  fill: 'transparent',
                  stroke: 'white',
                  strokeWidth: '0.7',
                  strokeOpacity: 0.8,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                Turning Ideas Into
              </text>
              <text
                x="0"
                y="104"
                textAnchor="start"
                className="slide-right"
                style={{
                  fontSize: '52.5px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  fill: 'transparent',
                  stroke: 'white',
                  strokeWidth: '0.7',
                  strokeOpacity: 0.8,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                Impactful Software
              </text>
              <text
                x="0"
                y="164"
                textAnchor="start"
                className="slide-left"
                style={{
                  fontSize: '52.5px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  fill: 'transparent',
                  stroke: 'white',
                  strokeWidth: '0.7',
                  strokeOpacity: 0.8,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                Solutions
              </text>
              
              {/* Animated dashes on top */}
              <text
                x="0"
                y="44"
                textAnchor="start"
                className="dash-slide-left"
                style={{
                  fontSize: '52.5px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  fill: 'transparent',
                  stroke: 'white',
                  strokeWidth: '1.75',
                  strokeDasharray: '30 100',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                Turning Ideas Into
              </text>
              <text
                x="0"
                y="104"
                textAnchor="start"
                className="dash-slide-right"
                style={{
                  fontSize: '52.5px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  fill: 'transparent',
                  stroke: 'white',
                  strokeWidth: '1.75',
                  strokeDasharray: '30 100',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                Impactful Software
              </text>
              <text
                x="0"
                y="164"
                textAnchor="start"
                className="dash-slide-left"
                style={{
                  fontSize: '52.5px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  fill: 'transparent',
                  stroke: 'white',
                  strokeWidth: '1.75',
                  strokeDasharray: '30 100',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                Solutions
              </text>
                </svg>
              </div>
        
              {/* Solid text overlay - hides hollow text, masked out on hover to reveal hollow text */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  maskImage: isHoveringText ? `radial-gradient(circle at ${relativeMousePosition.x}px ${relativeMousePosition.y}px, transparent 93px, black 157px)` : undefined,
                  WebkitMaskImage: isHoveringText ? `radial-gradient(circle at ${relativeMousePosition.x}px ${relativeMousePosition.y}px, transparent 93px, black 157px)` : undefined,
                  transform: heroTransform,
                  transition: 'transform 0.1s ease-out',
                  transformStyle: 'preserve-3d',
                }}
              >
                <svg 
                  width="752"
                  height="238"
                  viewBox="0 0 752 238" 
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMinYMid meet"
                >
                  <text
                    x="0"
                    y="44"
                    textAnchor="start"
                    className="slide-left"
                    style={{
                      fontSize: '52.5px',
                      fontWeight: 900,
                      letterSpacing: '-0.02em',
                      fill: 'white',
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                    }}
                  >
                    Turning Ideas Into
                  </text>
                  <text
                    x="0"
                    y="104"
                    textAnchor="start"
                    className="slide-right"
                    style={{
                      fontSize: '52.5px',
                      fontWeight: 900,
                      letterSpacing: '-0.02em',
                      fill: 'white',
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                    }}
                  >
                    Impactful Software
                  </text>
                  <text
                    x="0"
                    y="164"
                    textAnchor="start"
                    className="slide-left"
                    style={{
                      fontSize: '52.5px',
                      fontWeight: 900,
                      letterSpacing: '-0.02em',
                      fill: 'white',
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                    }}
                  >
                    Solutions
                  </text>
                </svg>
              </div>
            </div>
          </div>

            {/* Text and Button at bottom */}
            <div className="absolute left-0 md:scale-100 origin-left cta-container" style={{ bottom: 'calc(100vh - 410px)' }}>
              <style>{`
                @media (max-width: 767px) {
                  .cta-container {
                    left: 50% !important;
                    transform: translateX(-50%) !important;
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }
                  .cta-text {
                    font-size: 16px;
                    line-height: 1.15;
                    max-width: 95%;
                    width: 95%;
                    letter-spacing: -0.3px;
                    color: #ffffff !important;
                    text-align: center;
                  }
                  .cta-button {
                    display: inline-flex;
                    margin-left: auto;
                    margin-right: auto;
                    transform: scale(0.8);
                  }
                  .button-text {
                    white-space: nowrap;
                    font-size: 12px;
                    letter-spacing: -0.2px;
                  }
                }
                @media (min-width: 768px) {
                  .cta-container {
                    bottom: calc(50vh - 210px) !important;
                  }
                  .cta-button {
                    margin-left: 0;
                    margin-right: 0;
                  }
                }
              `}</style>
              <p className="cta-text mb-6 max-w-xl text-lg md:text-lg" style={{ color: '#3B82F6' }}>
                Have questions about technology, strategy, or solutions? We'll help you figure it out, no strings attached.
              </p>
              <a 
  href="mailto:info@propele.ca?subject=Complimentary Consultation Request"
  className="cta-button text-white pl-6 pr-2 py-2 rounded-full transition-all duration-300 flex items-center gap-0 hover:scale-105 hover:shadow-2xl relative overflow-hidden group"
  style={{ 
    background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
    boxShadow: '0 10px 30px rgba(96, 165, 250, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)',
    width: 'fit-content',
  }}
>
  {/* Shimmer animation */}
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>

  {/* Button text */}
  <span className="relative z-10 button-text">
    Book Complimentary Consultation
  </span>

  {/* Smaller, tighter icon */}
  <div className="bg-white rounded-full w-15 h-15 flex items-center justify-center relative z-10 ml-3 group-hover:rotate-45 transition-transform duration-300">
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#3B82F6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  </div>
</a>

            </div>

            {/* Right side - Animated Diagram (right center on desktop, centered on mobile) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[75%] -translate-y-1/2 w-full max-w-[450px] scale-[0.7] md:scale-100 md:left-auto md:right-0 md:translate-x-0 md:top-1/2 px-4 md:px-0">
              <AnimatedDiagram />
            </div>
          </div>
        </div>
      </div>

          {/* Services Section */}
          <div id="services" style={{ scrollSnapAlign: 'start' }}>
            <Services 
              onNavigateToIdeation={() => setCurrentPage('ideation')}
              onNavigateToDesign={() => setCurrentPage('design')}
              onNavigateToDevelopment={() => setCurrentPage('development')}
              onNavigateToMaintenance={() => setCurrentPage('maintenance')}
              onNavigateToScaling={() => setCurrentPage('scaling')}
            />
          </div>

          {/* About Section */}
          <div id="about" style={{ scrollSnapAlign: 'start' }}>
            <About />
          </div>

          {/* Get In Touch Section */}
          <div id="get-in-touch" style={{ scrollSnapAlign: 'start' }}>
            <GetInTouch />
          </div>
        </div>
      )}
    </>
  );
}