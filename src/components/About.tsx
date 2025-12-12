import { Card } from './ui/card';
import { Target, Eye, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About Academic Excellence & Tech Expo 2026
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              The Academic Excellence & Tech Expo 2026 is a premier platform bringing together educators, 
              administrators, technology providers, and innovators from across India. This three-day event 
              showcases the latest advancements in educational technology, teaching methodologies, and 
              academic resources.
            </p>
            <p className="text-muted-foreground text-lg mb-6">
              Set in the historic city of Mysore, this expo serves as a catalyst for transforming education 
              through innovation, collaboration, and knowledge sharing. Whether you're an educator seeking 
              new tools, an institution looking for solutions, or a provider wanting to showcase innovations, 
              this is the event you cannot miss.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Our Mission</h4>
                  <p className="text-sm text-muted-foreground">Empower education through technology and innovation</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Eye className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Our Vision</h4>
                  <p className="text-sm text-muted-foreground">Transform learning experiences nationwide</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <Card className="p-6 bg-gradient-to-br from-primary to-primary/80 text-white">
              <Zap className="h-10 w-10 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Why Mysore?</h3>
              <p className="text-white/90">
                Mysore, known as the cultural capital of Karnataka, is a hub of education and heritage. 
                The city's rich academic tradition makes it the perfect location for bringing together 
                education leaders and innovators.
              </p>
            </Card>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="font-bold text-3xl mb-2 text-primary">200+</h4>
                <p className="text-muted-foreground">Exhibitors & Vendors</p>
              </Card>
              <Card className="p-6">
                <h4 className="font-bold text-3xl mb-2 text-secondary">50+</h4>
                <p className="text-muted-foreground">Expert Sessions</p>
              </Card>
            </div>

            <Card className="p-6 bg-muted">
              <h4 className="font-semibold text-lg mb-3">Event Categories</h4>
              <div className="flex flex-wrap gap-2">
                {['EdTech', 'AI & ML', 'Robotics', 'Virtual Reality', 'Digital Content', 'School Management'].map((category) => (
                  <span key={category} className="px-3 py-1 bg-background rounded-full text-sm">
                    {category}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
