
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "VP of Digital Marketing",
      company: "TechFlow Solutions",
      content: "AEOLytics has completely transformed how we track our brand presence in AI platforms. We've seen a 40% increase in positive AI mentions since implementing their optimization strategies.",
      avatar: "SC",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "SEO Director",
      company: "GrowthLab Agency",
      content: "The competitive insights are game-changing. We can now see exactly how our clients stack up against competitors in AI search results and adjust our strategy accordingly.",
      avatar: "MR",
      rating: 5
    },
    {
      name: "Emily Foster",
      role: "Brand Manager",
      company: "Innovate Corp",
      content: "Real-time alerts have saved our brand reputation multiple times. When AI platforms started showing outdated information, we caught it immediately and took action.",
      avatar: "EF",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Trusted by <span className="text-[#5271ff]">Marketing Leaders</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how top brands are leveraging AEOLytics to dominate AI search results and protect their reputation.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
            >
              {/* Rating Stars */}
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#5271ff] fill-current" />
                ))}
              </div>
              
              {/* Quote */}
              <blockquote className="text-muted-foreground leading-relaxed mb-6 text-lg">
                "{testimonial.content}"
              </blockquote>
              
              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#5271ff] rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-sm text-[#5271ff] font-medium">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
