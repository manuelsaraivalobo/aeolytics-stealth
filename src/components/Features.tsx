import { Shield, Zap, TrendingUp, Bell, Users, Globe } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "Real-time Monitoring",
      description: "Track brand mentions across AI platforms 24/7 with instant updates."
    },
    {
      icon: TrendingUp,
      title: "Visibility Scoring",
      description: "Get detailed analytics on your share-of-voice and competitive positioning."
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Receive notifications for brand inaccuracies or sentiment changes."
    },
    {
      icon: Users,
      title: "Competitive Analysis",
      description: "Benchmark against competitors and identify improvement opportunities."
    },
    {
      icon: Globe,
      title: "Multi-Platform Support",
      description: "Monitor 30+ AI platforms including ChatGPT, Gemini, and Claude."
    },
    {
      icon: Shield,
      title: "Brand Protection",
      description: "Safeguard your reputation with proactive monitoring capabilities."
    }
  ];

  return (
    <section id="features" className="py-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features for 
            <span className="text-[#ffa500]"> AI Optimization</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to monitor and optimize your brand's AI presence.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 border border-gray-100 hover:border-[#5271ff]/20 hover:shadow-md transition-all duration-300"
            >
              <div className="w-10 h-10 bg-[#5271ff] rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
