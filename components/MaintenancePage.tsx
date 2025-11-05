'use client';
import { ArrowLeft, Activity, Wrench, Zap, Cloud, GitBranch, Shield } from 'lucide-react';
const textureImage = '/images/texture.png';

interface MaintenancePageProps {
  onBack: () => void;
}

const maintenanceSections = [
  {
    title: "Application Maintenance & Support",
    description: "Keep your applications running smoothly with proactive monitoring, updates, and optimization.",
    cards: [
      {
        title: "Performance Monitoring",
        description: "Ensure your applications stay fast, secure, and reliable. We continuously monitor system performance, track uptime, and proactively prevent issues before they impact users.",
        icon: Activity,
      },
      {
        title: "Bug Fixes & Feature Updates",
        description: "Keep your software up to date and error-free. Our team provides ongoing improvements, feature enhancements, and quick fixes to maintain optimal functionality.",
        icon: Wrench,
      },
      {
        title: "Version Upgrades & Optimization",
        description: "Stay ahead of the curve by upgrading to the latest versions and technologies. We fine-tune your apps for better speed, scalability, and long-term performance.",
        icon: Zap,
      },
    ],
  },
  {
    title: "Infrastructure & Operations Management",
    description: "Manage and optimize your infrastructure with expert DevOps practices and security measures.",
    cards: [
      {
        title: "Cloud Infrastructure Management",
        description: "Maximize efficiency and security with scalable cloud operations. We handle configuration, deployment, and ongoing optimization across AWS, Azure, and GCP.",
        icon: Cloud,
      },
      {
        title: "DevOps & Automation",
        description: "Accelerate development cycles through continuous integration, automated deployment, and infrastructure as code practices.",
        icon: GitBranch,
      },
      {
        title: "Security & Compliance Maintenance",
        description: "Protect your systems and data with regular security audits, vulnerability patching, and compliance checks that meet industry standards.",
        icon: Shield,
      },
    ],
  },
];

export function MaintenancePage({ onBack }: MaintenancePageProps) {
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
            Maintenance
          </h1>
          <p className="text-gray-700 max-w-3xl" style={{ fontSize: '20px', fontWeight: '400', lineHeight: '1.6' }}>
            Ensure your applications and infrastructure remain secure, optimized, and performant with our comprehensive maintenance services.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {maintenanceSections.map((section, sectionIndex) => (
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
