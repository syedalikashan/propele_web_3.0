'use client';
import { ArrowLeft, Palette, Award, Image, Users, Layout, PenTool, Grid, Eye, Search } from 'lucide-react';
const textureImage = '/images/texture.png';

interface DesignPageProps {
  onBack: () => void;
}

const designSections = [
  {
    title: "Product & Brand Design",
    description: "Craft meaningful visual experiences that build trust and engagement.",
    cards: [
      {
        title: "Product Design",
        description: "Craft beautiful and engaging digital products that impress your customers from the first moment.",
        icon: Palette,
      },
      {
        title: "Brand Identity",
        description: "Build a strong and consistent brand presence that shapes how customers perceive your company and builds lasting trust.",
        icon: Award,
      },
      {
        title: "Illustrations & Visual Language",
        description: "Establish a unique and recognizable look for your brand through custom visuals and illustrations that tell your story.",
        icon: Image,
      },
    ],
  },
  {
    title: "User Experience & Interface",
    description: "Design intuitive, human-centered digital experiences that your users love.",
    cards: [
      {
        title: "UX Design",
        description: "Deliver seamless and enjoyable user journeys by focusing on usability, research, and measurable improvements.",
        icon: Users,
      },
      {
        title: "UI Design",
        description: "Create responsive, accessible, and visually consistent interfaces that connect emotionally with users.",
        icon: Layout,
      },
      {
        title: "UX Writing",
        description: "Shape your product's tone with clear, friendly, and action-oriented content that guides users effortlessly.",
        icon: PenTool,
      },
    ],
  },
  {
    title: "Systems & Accessibility",
    description: "Build scalable, consistent, and inclusive design foundations.",
    cards: [
      {
        title: "Design Systems",
        description: "Create a cohesive system of reusable design components to ensure scalability and consistency across all products.",
        icon: Grid,
      },
      {
        title: "Accessibility",
        description: "Make your products inclusive with accessibility audits and workshops to ensure everyone can use your software.",
        icon: Eye,
      },
      {
        title: "Discovery & Research",
        description: "Understand your market and users deeply to ensure your design decisions align with business goals and product-market fit.",
        icon: Search,
      },
    ],
  },
];

export function DesignPage({ onBack }: DesignPageProps) {
  return (
    <section 
      className="relative min-h-screen flex flex-col px-8 overflow-hidden services-exclude-cursor"
      style={{
        background: 'linear-gradient(to bottom, #60A5FA 0%, #FFFFFF 100%)',
        paddingTop: '100px',
        paddingBottom: '60px',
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

      {/* Circle with light blue color - smooth fade from center to edges */}
      <div 
        className="absolute rounded-full z-0"
        style={{
          background: 'radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, rgba(96, 165, 250, 0.3) 40%, rgba(96, 165, 250, 0) 70%)',
          width: '460px',
          height: '460px',
          top: '30%',
          right: '10%',
          transform: 'translate(0, -50%)',
        }}
      />

      {/* Overlay from top to bottom using white */}
      <div 
        className="absolute top-0 left-0 right-0 z-0"
        style={{
          height: '40vh',
          background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 100%)',
        }}
      />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-900 mb-8 hover:text-gray-700 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span style={{ fontSize: '16px', fontWeight: '500' }}>Back to Services</span>
        </button>

        {/* Header */}
        <div className="mb-16">
          <h1 className="text-gray-900 mb-6" style={{ fontSize: '48px', fontWeight: '700', lineHeight: '1.2' }}>
            Design
          </h1>
          <p className="text-gray-700 max-w-3xl" style={{ fontSize: '20px', fontWeight: '400', lineHeight: '1.6' }}>
            Discover how we turn bold ideas into impactful products — and help our clients achieve lasting success.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {designSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {/* Section Header */}
              <div className="mb-8">
                <h2 className="text-gray-900 mb-3" style={{ fontSize: '36px', fontWeight: '700' }}>
                  {section.title}
                </h2>
                <p className="text-gray-700 max-w-4xl" style={{ fontSize: '18px', fontWeight: '400', lineHeight: '1.6' }}>
                  {section.description}
                </p>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {section.cards.map((card, cardIndex) => {
                  const Icon = card.icon;
                  return (
                    <div 
                      key={cardIndex}
                      className="bg-white rounded-lg p-6"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex-shrink-0 flex items-center justify-center rounded-lg bg-[#60A5FA]/10" style={{ width: '60px', height: '60px' }}>
                          <Icon className="text-[#60A5FA]" strokeWidth={1.5} style={{ width: '45px', height: '45px' }} />
                        </div>
                        <h3 className="text-gray-900" style={{ fontSize: '20px', fontWeight: '700' }}>
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-gray-600" style={{ fontSize: '14px', fontWeight: '400', lineHeight: '1.6' }}>
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
