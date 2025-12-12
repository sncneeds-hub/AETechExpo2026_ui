import { Target, TrendingUp, Handshake, Megaphone, Star, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

const benefits = [
  {
    icon: Target,
    title: 'Targeted Audience',
    description: 'Connect directly with decision-makers from 100+ schools and 10,000+ education stakeholders.',
  },
  {
    icon: TrendingUp,
    title: 'Brand Visibility',
    description: 'Showcase your products and services to a highly engaged audience of educators and parents.',
  },
  {
    icon: Handshake,
    title: 'Partnership Opportunities',
    description: 'Build strategic partnerships with schools, institutions, and education technology providers.',
  },
  {
    icon: Megaphone,
    title: 'Market Your Solutions',
    description: 'Demonstrate your educational products, services, and innovations through live presentations.',
  },
  {
    icon: Star,
    title: 'Thought Leadership',
    description: 'Position your brand as an industry leader through speaking opportunities and workshops.',
  },
  {
    icon: Globe,
    title: 'Regional Reach',
    description: 'Tap into Mysore and Karnataka\'s growing education market with extensive local coverage.',
  },
];

export default function WhyExhibit() {
  const navigate = useNavigate();
  
  return (
    <section className="py-16 md:py-24 section-exhibit">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-gradient mb-6">
            Why Exhibit at AE Tech Expo 2026?
          </h2>
          <p className="text-xs md:text-sm text-foreground/70 font-medium leading-relaxed">
            Maximize your ROI by reaching thousands of qualified buyers and decision-makers in one place
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="card-premium p-7 md:p-8 rounded-xl group hover-lift hover-glow stagger-item grid-pattern"
            >
              <div className="relative transform-3d">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 shadow-md shimmer" style={{
                  background: 'linear-gradient(135deg, hsl(213 97% 35%) 0%, hsl(178 100% 42%) 100%)'
                }}>
                  <benefit.icon className="w-8 h-8 text-white icon-rotate icon-glow" />
                </div>
              </div>
              <h3 className="font-heading text-sm font-bold mb-3 text-foreground group-hover:text-primary transition-colors clip-reveal">{benefit.title}</h3>
              <p className="text-xs md:text-sm text-foreground/70 leading-relaxed font-medium">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="card-premium inline-block px-8 md:px-10 py-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <p className="text-base md:text-lg font-bold text-accent mb-3 font-heading">Limited Exhibition Spaces Available!</p>
            <p className="text-xs md:text-sm text-foreground/70 font-semibold mb-6">Book your booth today and secure prime positioning</p>
            <Button 
              onClick={() => {
                // Analytics tracking removed - Blink SDK no longer used
                navigate('/register');
              }}
              className="bg-gradient-to-r from-primary to-accent text-white font-bold px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Reserve Your Booth
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
