'use client';
import { ArrowLeft, Smartphone, TabletSmartphone, Zap, Code2, Brain, MessageSquare, Eye, BarChart3, Globe, Server, Layers, Puzzle, FileCode, Building2, Cloud, RefreshCw } from 'lucide-react';
const textureImage = '/images/texture.png';

interface DevelopmentPageProps {
  onBack: () => void;
}

const developmentSections = [
  {
    title: "Mobile Development Services",
    description: "Build native and cross-platform mobile applications that deliver exceptional user experiences.",
    cards: [
      {
        title: "iOS Development",
        description: "Build top-tier iOS applications using the latest Apple technologies. Deliver seamless user experiences with performance and polish.",
        icon: Smartphone,
      },
      {
        title: "Android Development",
        description: "Create robust, scalable Android apps powered by Kotlin and Java. Designed for speed, stability, and user satisfaction.",
        icon: TabletSmartphone,
      },
      {
        title: "Flutter Development",
        description: "Accelerate your go-to-market strategy with Flutter. Build cross-platform apps that combine performance and a native feel.",
        icon: Zap,
      },
      {
        title: "React Native Development",
        description: "Reduce development time and cost with React Native. Build apps for multiple platforms using a single, efficient codebase.",
        icon: Code2,
      },
    ],
  },
  {
    title: "AI & Data Services",
    description: "Harness the power of artificial intelligence and data science to drive intelligent business decisions.",
    cards: [
      {
        title: "Machine Learning Solutions",
        description: "Empower your business with predictive models and intelligent automation to make smarter, data-driven decisions.",
        icon: Brain,
      },
      {
        title: "Natural Language Processing (NLP)",
        description: "Turn unstructured text into valuable insights. Use NLP to power chatbots, analyze sentiment, or automate document review.",
        icon: MessageSquare,
      },
      {
        title: "Dashboard",
        description: "Create powerful, interactive dashboards that visualize your data and provide real-time insights for informed decision-making.",
        icon: Eye,
      },
      {
        title: "Data Science & Predictive Analytics",
        description: "Unlock patterns hidden in your data. Forecast trends, detect anomalies, and optimize performance with advanced analytics.",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Web Development Services",
    description: "Create modern, scalable web applications with cutting-edge technologies and best practices.",
    cards: [
      {
        title: "Frontend Development",
        description: "Deliver engaging, responsive, and high-performance web interfaces using modern frameworks like React, Vue, and Angular.",
        icon: Globe,
      },
      {
        title: "Backend Development",
        description: "Build secure, scalable, and efficient server-side solutions with Node.js, Python, Ruby on Rails, or Java.",
        icon: Server,
      },
      {
        title: "Full-Stack Web Development",
        description: "Accelerate delivery with unified full-stack solutions. Our team handles everything from databases to dynamic frontends.",
        icon: Layers,
      },
      {
        title: "CMS & Platform Integration",
        description: "Empower your business with custom integrations, from HubSpot to headless CMS, designed for automation and flexibility.",
        icon: Puzzle,
      },
    ],
  },
  {
    title: "Application Development",
    description: "Develop custom software solutions tailored to your unique business needs and goals.",
    cards: [
      {
        title: "Custom Software Development",
        description: "Turn your ideas into tailored software solutions. From concept to launch, we deliver applications built around your needs.",
        icon: FileCode,
      },
      {
        title: "Enterprise Application Development",
        description: "Develop secure, scalable, and performance-driven enterprise apps to streamline operations and improve productivity.",
        icon: Building2,
      },
      {
        title: "Cloud Application Development",
        description: "Harness the power of the cloud to build scalable and resilient applications accessible anytime, anywhere.",
        icon: Cloud,
      },
      {
        title: "Application Modernization",
        description: "Upgrade legacy systems with modern technologies, enhanced performance, and a user-focused design.",
        icon: RefreshCw,
      },
    ],
  },
];

export function DevelopmentPage({ onBack }: DevelopmentPageProps) {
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
            Development
          </h1>
          <p className="text-gray-700 max-w-3xl" style={{ fontSize: '20px', fontWeight: '400', lineHeight: '1.6' }}>
            Build cutting-edge digital solutions with our comprehensive development services across mobile, web, AI, and enterprise applications.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {developmentSections.map((section, sectionIndex) => (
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
