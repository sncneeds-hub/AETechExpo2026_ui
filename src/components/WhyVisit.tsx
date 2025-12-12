import { Lightbulb, Users, Handshake, GraduationCap, Target, Sparkles } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

const visitReasons = [
  {
    icon: Lightbulb,
    title: 'Discover Innovation',
    description: 'Explore cutting-edge educational technology and innovative teaching methodologies from leading providers.'
  },
  {
    icon: Handshake,
    title: 'Network & Connect',
    description: 'Build valuable connections with educators, administrators, and technology experts from across the country.'
  },
  {
    icon: GraduationCap,
    title: 'Professional Development',
    description: 'Attend workshops, seminars, and live demonstrations to enhance your professional skills.'
  },
  {
    icon: Sparkles,
    title: 'Live Demonstrations',
    description: 'Experience products and solutions firsthand through interactive demos and hands-on sessions.'
  },
  {
    icon: Target,
    title: 'Industry Insights',
    description: 'Gain valuable insights from thought leaders and industry experts through keynote sessions.'
  },
  {
    icon: Users,
    title: 'Collaborate & Learn',
    description: 'Share best practices and learn from peers in an environment designed for collaboration.'
  }
];

const exhibitReasons = [
  {
    icon: Users,
    title: 'Reach Target Audience',
    description: 'Connect directly with decision-makers from educational institutions across India.'
  },
  {
    icon: Target,
    title: 'Brand Visibility',
    description: 'Showcase your products and services to a highly engaged audience of 50,000+ visitors.'
  },
  {
    icon: Handshake,
    title: 'Generate Leads',
    description: 'Capture qualified leads and build your sales pipeline with direct customer interactions.'
  },
  {
    icon: Sparkles,
    title: 'Launch New Products',
    description: 'Perfect platform to introduce and demonstrate your latest innovations to the market.'
  }
];

export default function WhyVisit() {
  return (
    <>
      <section id="why-visit" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Visit?</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Discover the latest trends, network with industry leaders, and explore innovative solutions that will transform education
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visitReasons.map((reason, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <reason.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm">{reason.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Exhibit?</h2>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Maximize your reach and impact by showcasing your innovations at the region's premier education and technology expo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {exhibitReasons.map((reason, index) => (
              <Card key={index} className="p-6 bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
                <div className="p-3 bg-white/10 rounded-lg w-fit mb-4">
                  <reason.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-white">{reason.title}</h3>
                <p className="text-white/80 text-sm">{reason.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="bg-white text-primary border-white hover:bg-white/90">
              Book Your Booth Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
