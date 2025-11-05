'use client';
import { useState, useEffect } from 'react';

export function CursorCircle() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHoveringText, setIsHoveringText] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Check if hovering over text elements
      const target = e.target as HTMLElement;
      
      // Check if we're hovering over the hero text area
      const isInHeroText = target.closest('.hero-text-area');
      
      if (isInHeroText) {
        setIsHoveringText(true);
        return;
      }
      
      // Check if we're hovering over the navbar, services section, or footer
      const isInNavbar = target.closest('.navbar-exclude-cursor');
      const isInServices = target.closest('.services-exclude-cursor');
      const isInFooter = target.closest('footer');
      
      if (isInNavbar || isInServices || isInFooter) {
        setIsHoveringText(false);
        return;
      }
      
      const isText = target.tagName === 'H1' || 
                     target.tagName === 'P' || 
                     target.tagName === 'SPAN' ||
                     target.closest('h1, p, span, a, button, label');
      setIsHoveringText(!!isText);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return null;
}
