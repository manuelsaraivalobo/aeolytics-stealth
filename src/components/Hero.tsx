
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-[#5271ff]/20 to-[#5271ff]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-[#5271ff]/10 to-[#5271ff]/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm border border-[#5271ff]/20 rounded-full text-sm font-medium text-[#5271ff] mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-[#5271ff] rounded-full mr-2 animate-pulse"></span>
            AI Answer Engine Optimization Platform
          </div>
          
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
            Monitor Your Brand in{" "}
            <span className="text-[#5271ff]">
              AI Overviews
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl leading-relaxed animate-fade-in">
            Track how your brand appears in ChatGPT, Gemini, Perplexity, and other AI platforms. 
            Get real-time insights and optimize your content for maximum AI visibility.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in">
            <Button 
              size="lg" 
              className="bg-[#5271ff] hover:bg-[#5271ff]/90 text-white px-8 py-4 text-lg font-semibold group"
            >
              Request Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-[#5271ff] text-[#5271ff] hover:bg-[#5271ff]/10 px-8 py-4 text-lg font-semibold group"
            >
              <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground animate-fade-in">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Real-time monitoring
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#5271ff] rounded-full"></div>
              30+ AI platforms tracked
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#5271ff] rounded-full"></div>
              SOC 2 compliant
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
