
import { Monitor, BarChart3, Lightbulb } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Monitor,
      title: "Track AI Mentions",
      description: "Monitor how your brand appears across 30+ AI platforms in real-time."
    },
    {
      icon: BarChart3,
      title: "Analyze Performance",
      description: "Get visibility scores and competitive benchmarking insights."
    },
    {
      icon: Lightbulb,
      title: "Optimize Content",
      description: "Receive actionable suggestions to improve AI visibility."
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How <span className="text-[#5271ff]">AEOLytics</span> Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your AI visibility with our simple 3-step process.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-200 z-0" />
              )}
              
              <div className="relative bg-white rounded-xl p-6 border border-gray-100 hover:shadow-md transition-all duration-300">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-6 h-6 bg-[#5271ff] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className="w-12 h-12 bg-[#5271ff] rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
