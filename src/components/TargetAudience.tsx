
import { Users, TrendingUp, Shield, Building } from "lucide-react";

const TargetAudience = () => {
  const audiences = [
    {
      icon: TrendingUp,
      title: "Digital Marketing Teams",
      description: "Track and optimize your brand's presence across all AI platforms with comprehensive analytics and actionable insights.",
      features: ["Multi-platform tracking", "Performance analytics", "Optimization recommendations"]
    },
    {
      icon: Users,
      title: "SEO/SEM Managers",
      description: "Extend your search optimization strategy to include AI platforms and maintain competitive advantage in the evolving search landscape.",
      features: ["AI search optimization", "Competitive benchmarking", "Keyword performance tracking"]
    },
    {
      icon: Shield,
      title: "Brand Reputation Managers",
      description: "Proactively monitor and protect your brand's reputation across AI platforms with real-time alerts and sentiment analysis.",
      features: ["Real-time monitoring", "Sentiment tracking", "Crisis prevention alerts"]
    },
    {
      icon: Building,
      title: "Marketing Agencies",
      description: "Offer cutting-edge AI optimization services to your clients with comprehensive reporting and white-label solutions.",
      features: ["Client reporting", "White-label options", "Multi-client management"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Who's It For?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            AEOLytics is designed for forward-thinking professionals who understand the importance of AI visibility in today's digital landscape.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 hover:border-[#5271ff]/20 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-[#5271ff] to-[#5271ff] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <audience.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                {audience.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                {audience.description}
              </p>
              
              <ul className="space-y-2">
                {audience.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-[#5271ff] rounded-full mr-3"></div>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
