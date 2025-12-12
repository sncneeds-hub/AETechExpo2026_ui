import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Star, Users, Zap } from 'lucide-react';

export default function Exhibitors() {

  const exhibitorCategories = [
    {
      icon: Zap,
      title: 'EdTech Solutions',
      description: 'Digital learning platforms, assessment tools, and online course providers',
      count: '45+ Exhibitors'
    },
    {
      icon: Star,
      title: 'AI & Machine Learning',
      description: 'AI-powered personalized learning, intelligent tutoring systems, and analytics',
      count: '32+ Exhibitors'
    },
    {
      icon: Users,
      title: 'Institutional Solutions',
      description: 'School management systems, ERP solutions, and administrative tools',
      count: '38+ Exhibitors'
    }
  ];

  const featuredExhibitors = [
    'BYJU\'S', 'Vedantu', 'Unacademy', 'Khan Academy', 'Coursera', 'Udemy',
    'Microsoft Education', 'Google for Education', 'Apple Education', 'Amazon Education',
    'IBM Skills Academy', 'Infosys Foundation'
  ];

  return (
    <section id="exhibitors" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Exhibitors & Partners</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Meet over 200 leading education technology companies, publishers, and institutional solution providers showcasing innovation in education.
          </p>
        </div>

        {/* Exhibitor Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {exhibitorCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-muted-foreground mb-4">{category.description}</p>
                <Badge variant="secondary">{category.count}</Badge>
              </Card>
            );
          })}
        </div>

        {/* Featured Partners */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-8 text-center">Known Partners & Exhibitors</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredExhibitors.map((exhibitor, index) => (
              <Card key={index} className="p-4 flex items-center justify-center text-center hover:shadow-md transition-shadow">
                <span className="font-semibold text-sm">{exhibitor}</span>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <Card className="p-8 bg-gradient-to-r from-primary/5 to-secondary/5">
          <h3 className="text-2xl font-bold mb-6">Why Exhibitors Choose AE Tech Expo</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="text-2xl">🎯</div>
              <div>
                <h4 className="font-semibold mb-2">Highly Targeted Audience</h4>
                <p className="text-muted-foreground">Reach decision-makers, educators, and institution heads directly</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">🤝</div>
              <div>
                <h4 className="font-semibold mb-2">B2B Networking</h4>
                <p className="text-muted-foreground">Connect with schools, colleges, and educational institutions</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">📊</div>
              <div>
                <h4 className="font-semibold mb-2">Lead Generation</h4>
                <p className="text-muted-foreground">Generate qualified leads and business opportunities</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">🌟</div>
              <div>
                <h4 className="font-semibold mb-2">Brand Visibility</h4>
                <p className="text-muted-foreground">Gain maximum exposure in the education sector</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
