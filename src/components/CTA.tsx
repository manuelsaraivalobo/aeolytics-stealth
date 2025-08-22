
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#5271ff] to-[#4158d0] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#5271ff]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Dominate AI Search Results?
          </h2>
          <p className="text-xl text-blue-100 mb-12 leading-relaxed">
            Join forward-thinking brands who are already optimizing their presence across AI platforms. 
            Start monitoring your brand in AI Overviews today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-white hover:bg-gray-100 text-[#5271ff] px-8 py-4 text-lg font-semibold group"
            >
              Request Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold group"
            >
              <Mail className="mr-2 w-5 h-5" />
              Get Updates
            </Button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-blue-200">Brands Monitored</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">30+</div>
              <div className="text-blue-200">AI Platforms Tracked</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">99.9%</div>
              <div className="text-blue-200">Uptime Guarantee</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
