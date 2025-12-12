import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Check, Users, TrendingUp, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Registration() {
  const registrationTypes = [
    {
      type: 'Visitor/Educator',
      price: '₹499',
      duration: 'Single Day',
      icon: Users,
      benefits: [
        'Access to exhibition halls',
        'All expert sessions & workshops',
        'Networking events',
        'Refreshments & meals',
        'Certificate of attendance',
        'Exclusive event merchandise'
      ],
      cta: '/register',
      highlight: false
    },
    {
      type: 'Vendor/Exhibitor',
      price: 'Starting ₹50,000',
      duration: 'Full Event',
      icon: TrendingUp,
      benefits: [
        'Premium exhibition stall',
        'Lead generation opportunities',
        'Networking with B2B clients',
        'Speaking opportunity',
        'Branding & visibility',
        'VIP lounge access'
      ],
      cta: '/register/vendor',
      highlight: true
    },
    {
      type: 'School/Institution',
      price: 'Custom Packages',
      duration: 'Bulk Registration',
      icon: Award,
      benefits: [
        'Discounted bulk rates',
        'Student group registration',
        'Award submission opportunity',
        'Academic showcase options',
        'Institutional branding',
        'Custom workshop sessions'
      ],
      cta: '/register',
      highlight: false
    }
  ];

  const whyRegister = [
    {
      icon: '🎓',
      title: 'Learn & Grow',
      description: 'Access latest education trends and best practices from industry experts'
    },
    {
      icon: '🤝',
      title: 'Network',
      description: 'Connect with educators, innovators, and solution providers'
    },
    {
      icon: '🚀',
      title: 'Discover Innovation',
      description: 'Explore cutting-edge EdTech solutions and tools'
    },
    {
      icon: '🏆',
      title: 'Gain Recognition',
      description: 'Submit entries for academic excellence and innovation awards'
    },
    {
      icon: '📜',
      title: 'Get Certified',
      description: 'Receive certificate of participation and completion'
    },
    {
      icon: '🎁',
      title: 'Exclusive Perks',
      description: 'Merchandise, discounts, and special surprises for attendees'
    }
  ];

  return (
    <section id="register" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Register Now</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of education leaders, innovators, and future-minded educators at India's premier educational technology expo.
          </p>
        </div>

        {/* Registration Types */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {registrationTypes.map((reg, index) => {
            const Icon = reg.icon;
            return (
              <Card 
                key={index}
                className={`p-8 flex flex-col transition-all ${
                  reg.highlight 
                    ? 'ring-2 ring-primary shadow-lg scale-105' 
                    : 'hover:shadow-md'
                }`}
              >
                {reg.highlight && (
                  <Badge className="w-fit mb-4 bg-primary">Most Popular</Badge>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{reg.type}</h3>
                </div>
                <div className="mb-2">
                  <p className="text-3xl font-bold text-primary">{reg.price}</p>
                  <p className="text-sm text-muted-foreground">{reg.duration}</p>
                </div>
                <div className="flex-1 mb-6">
                  <ul className="space-y-3">
                    {reg.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={reg.cta}>
                  <Button 
                    className="w-full"
                    variant={reg.highlight ? "default" : "outline"}
                    size="lg"
                  >
                    Register Now
                  </Button>
                </Link>
              </Card>
            );
          })}
        </div>

        {/* Why Register */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Why Register?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {whyRegister.map((item, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Registration Stats & CTA */}
        <Card className="p-8 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">5000+</p>
              <p className="text-white/90">Expected Attendees</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">200+</p>
              <p className="text-white/90">Exhibitors & Partners</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">Jan 9-11</p>
              <p className="text-white/90">2026 • Mysore</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="secondary" size="lg">
                Register for Event
              </Button>
            </Link>
            <Link to="/register/vendor">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Become an Exhibitor
              </Button>
            </Link>
          </div>
        </Card>

        {/* FAQ Preview */}
        <div className="mt-16 bg-muted p-8 rounded-lg">
          <h3 className="text-xl font-bold mb-6">Common Questions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">📍 Where is the expo?</h4>
              <p className="text-muted-foreground text-sm">Maharaja Ground, Mysore - easily accessible from all major cities</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🎫 Can I get a refund?</h4>
              <p className="text-muted-foreground text-sm">Yes, refunds available up to 7 days before the event</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🚌 Is accommodation provided?</h4>
              <p className="text-muted-foreground text-sm">We can assist with hotel partnerships and accommodation packages</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">📧 When do I get details?</h4>
              <p className="text-muted-foreground text-sm">Confirmation and schedule details sent via email within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
