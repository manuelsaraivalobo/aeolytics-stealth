
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-[#5271ff] rounded-lg mr-3 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold text-foreground">AEO<span className="text-[#ffa500]">Lytics</span></span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-muted-foreground hover:text-[#5271ff] transition-colors">Features</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-[#5271ff] transition-colors">How it Works</a>
            <a href="#testimonials" className="text-muted-foreground hover:text-[#5271ff] transition-colors">Testimonials</a>
            <a href="#pricing" className="text-muted-foreground hover:text-[#5271ff] transition-colors">Pricing</a>
          </div>
          
          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="text-muted-foreground hover:text-[#5271ff]">
              Sign In
            </Button>
            <Button className="bg-[#5271ff] hover:bg-[#5271ff]/90 text-white">
              Request Demo
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            <a href="#features" className="block text-muted-foreground hover:text-[#5271ff] transition-colors">Features</a>
            <a href="#how-it-works" className="block text-muted-foreground hover:text-[#5271ff] transition-colors">How it Works</a>
            <a href="#testimonials" className="block text-muted-foreground hover:text-[#5271ff] transition-colors">Testimonials</a>
            <a href="#pricing" className="block text-muted-foreground hover:text-[#5271ff] transition-colors">Pricing</a>
            <div className="pt-4 space-y-2">
              <Button variant="ghost" className="w-full text-muted-foreground hover:text-[#5271ff]">
                Sign In
              </Button>
              <Button className="w-full bg-[#5271ff] hover:bg-[#5271ff]/90 text-white">
                Request Demo
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
