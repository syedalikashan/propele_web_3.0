'use client';
import { ArrowLeft, Eye, CheckCircle2, TrendingUp, Lightbulb, MessageSquare, Zap, Search, Target, Sparkles } from 'lucide-react';
const textureImage = '/images/texture.png';

interface IdeationPageProps {
  onBack: () => void;
}

const ideationSections = [
  {
    title: "Discover Opportunities",
    description: "Assess desirability, usability, feasibility, and market fit to reduce launch risk and ensure product success.",
    cards: [
      {
        title: "User Insights",
        description: "We begin by understanding real user needs and pain points to ensure every idea starts with empathy and purpose.",
        icon: Eye,
      },
      {
        title: "Desirability Check",
        description: "Before we build anything, we validate if it's the right product to create — one that people truly want and value.",
        icon: CheckCircle2,
      },
      {
        title: "Business Alignment",
        description: "We connect product ideas with your business goals, ensuring that innovation supports both user satisfaction and growth.",
        icon: TrendingUp,
      },
    ],
  },
  {
    title: "Shape the Concept",
    description: "Define your product vision, solve key challenges, and plan core features for implementation.",
    cards: [
      {
        title: "Collaborative Ideation",
        description: "Through workshops and creative sprints, we turn abstract ideas into structured, actionable concepts.",
        icon: Lightbulb,
      },
      {
        title: "Simple Solutions",
        description: "We use clear communication and teamwork to solve complex challenges, ensuring every idea stays practical and impactful.",
        icon: MessageSquare,
      },
      {
        title: "Rapid Prototyping",
        description: "We bring ideas to life quickly with interactive prototypes that help test usability and gather real feedback early.",
        icon: Zap,
      },
    ],
  },
  {
    title: "Validate & Refine",
    description: "Leverage user insights to enhance design, functionality, and to build innovative, scalable solutions.",
    cards: [
      {
        title: "Feasibility Assessment",
        description: "Our experts evaluate the technical possibilities to ensure your product can be built efficiently and at scale.",
        icon: Search,
      },
      {
        title: "Product–Market Fit",
        description: "Once the concept is validated, we test it with real users and metrics to confirm it meets market demand.",
        icon: Target,
      },
      {
        title: "Innovation & R&D",
        description: "We identify opportunities for growth by integrating emerging technologies and refining the solution for long-term success.",
        icon: Sparkles,
      },
    ],
  },
];

export function IdeationPage({ onBack }: IdeationPageProps) {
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
            Ideation
          </h1>
          <p className="text-gray-700 max-w-3xl" style={{ fontSize: '20px', fontWeight: '400', lineHeight: '1.6' }}>
            Discover how we turn bold ideas into impactful products — and help our clients achieve lasting success.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {ideationSections.map((section, sectionIndex) => (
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
