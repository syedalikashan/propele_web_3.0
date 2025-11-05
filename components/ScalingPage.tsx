'use client';
import { ArrowLeft, Gauge, GitBranch, Sparkles, Users, UserPlus, Workflow, Target, Globe2, BarChart } from 'lucide-react';
const textureImage = '/images/texture.png';

interface ScalingPageProps {
  onBack: () => void;
}

const scalingSections = [
  {
    title: "Product Scaling & Optimization",
    description: "Optimize and expand your product to handle growth and deliver exceptional performance at scale.",
    cards: [
      {
        title: "Performance Optimization",
        description: "Enhance your product's speed and reliability. We fine-tune code, optimize databases, and implement caching to deliver seamless performance under any load.",
        icon: Gauge,
      },
      {
        title: "Architecture Modernization",
        description: "Refactor your existing architecture into scalable, modular systems designed to support growth, flexibility, and long-term maintainability.",
        icon: GitBranch,
      },
      {
        title: "Feature Expansion",
        description: "Scale your product capabilities by adding new features that meet evolving customer needs and open new revenue streams.",
        icon: Sparkles,
      },
    ],
  },
  {
    title: "Team Scaling & Resource Augmentation",
    description: "Expand your team with expert talent and integrate seamlessly into your development processes.",
    cards: [
      {
        title: "Dedicated Teams",
        description: "Quickly expand your development capacity with dedicated engineers, designers, and QA experts aligned with your processes and goals.",
        icon: Users,
      },
      {
        title: "On-Demand Specialists",
        description: "Access expert talent when you need it — from data scientists to DevOps engineers — to meet deadlines or accelerate delivery.",
        icon: UserPlus,
      },
      {
        title: "Agile Process Integration",
        description: "Seamlessly integrate our teams into your workflow with transparent communication, sprint planning, and agile collaboration practices.",
        icon: Workflow,
      },
    ],
  },
  {
    title: "Business Scaling & Growth Enablement",
    description: "Drive sustainable business growth through strategic expansion and data-driven decision making.",
    cards: [
      {
        title: "Market Expansion Strategy",
        description: "Leverage data-driven insights to identify new opportunities, markets, and audiences that can drive sustainable growth.",
        icon: Target,
      },
      {
        title: "Product Localization & Adaptation",
        description: "Reach global markets by adapting your product for different regions — language, UX, and compliance tailored to local users.",
        icon: Globe2,
      },
      {
        title: "Analytics & Performance Insights",
        description: "Use advanced analytics and business intelligence to measure impact, track KPIs, and guide decisions for scalable success.",
        icon: BarChart,
      },
    ],
  },
];

export function ScalingPage({ onBack }: ScalingPageProps) {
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
            Scaling
          </h1>
          <p className="text-gray-700 max-w-3xl" style={{ fontSize: '20px', fontWeight: '400', lineHeight: '1.6' }}>
            Scale your product, team, and business to meet growing demands and unlock new opportunities for sustainable growth.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {scalingSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {/* Section Header */}
              <div className="mb-8">
                <h2 className="text-gray-900 mb-2" style={{ fontSize: '36px', fontWeight: '700' }}>
                  {section.title}
                </h2>
                <p className="text-gray-700" style={{ fontSize: '16px', fontWeight: '400', lineHeight: '1.6' }}>
                  {section.description}
                </p>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
