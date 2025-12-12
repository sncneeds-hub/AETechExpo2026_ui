import { Trophy, Star, Medal, Award as AwardIcon, Zap, Target } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface Award {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  category: string;
}

const awards: Award[] = [
  {
    icon: Trophy,
    title: 'Innovation Excellence Award',
    description: 'Recognizing groundbreaking educational technologies and methodologies that transform learning experiences.',
    category: 'Technology'
  },
  {
    icon: Medal,
    title: 'Best EdTech Solution Award',
    description: 'Awarded to the most impactful and user-friendly educational technology platform or application.',
    category: 'EdTech'
  },
  {
    icon: Star,
    title: 'Educational Leadership Award',
    description: 'Honoring visionary leaders in education who drive systemic change and improve academic outcomes.',
    category: 'Leadership'
  },
  {
    icon: AwardIcon,
    title: 'Best Educational Institution Award',
    description: 'Celebrating schools and institutions demonstrating outstanding academic excellence and innovation.',
    category: 'Institution'
  },
  {
    icon: Zap,
    title: 'Future-Ready Educator Award',
    description: 'Recognizing teachers and educators who effectively integrate technology and modern pedagogies in teaching.',
    category: 'Education'
  },
  {
    icon: Target,
    title: 'Student Achievement Award',
    description: 'Celebrating exceptional students who demonstrate academic excellence, innovation, and leadership.',
    category: 'Student'
  }
];

export default function Awards() {
  return (
    <section id="awards" className="py-20 bg-gradient-to-b from-background to-secondary/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Trophy className="h-6 w-6 text-primary" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Recognition & Awards</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            AE Tech Expo 2026 celebrates excellence across education and technology through prestigious awards
            recognizing innovation, leadership, and transformative impact.
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {awards.map((award, index) => {
            const IconComponent = award.icon;
            return (
              <Card
                key={index}
                className="group relative p-8 bg-white/50 hover:bg-white/80 dark:bg-white/5 dark:hover:bg-white/10 border border-white/20 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer backdrop-blur-sm"
              >
                {/* Icon Container */}
                <div className="mb-6 inline-flex p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300">
                  <IconComponent className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Content */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                    {award.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {award.description}
                  </p>
                </div>

                {/* Category Badge */}
                <div className="inline-block">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary/20 transition-all duration-300">
                    {award.category}
                  </span>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border-2 border-primary/0 group-hover:border-primary/20 transition-all duration-300 pointer-events-none" />
              </Card>
            );
          })}
        </div>

        {/* Award Eligibility Section */}
        <Card className="p-10 bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 mb-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Award Eligibility & Categories</h3>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                    <span className="text-primary font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Open to All Organizations</h4>
                    <p className="text-muted-foreground text-sm">Educational institutions, EdTech companies, and individual educators are eligible</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                    <span className="text-primary font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Merit-Based Selection</h4>
                    <p className="text-muted-foreground text-sm">Awards are determined by an independent jury of education and technology experts</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                    <span className="text-primary font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Public Recognition</h4>
                    <p className="text-muted-foreground text-sm">Winners receive certificates, media coverage, and special recognition at the expo</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Why Participate?</h3>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center mt-1">
                    <Star className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Enhanced Credibility</h4>
                    <p className="text-muted-foreground text-sm">National recognition boosts your institution or organization's reputation</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center mt-1">
                    <Star className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Market Visibility</h4>
                    <p className="text-muted-foreground text-sm">Get exposure to 50,000+ visitors and education sector leaders</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center mt-1">
                    <Star className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Networking Opportunities</h4>
                    <p className="text-muted-foreground text-sm">Connect with educational leaders, policymakers, and potential partners</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Awards Calendar */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 bg-white/50 dark:bg-white/5 border border-white/20 text-center">
            <div className="inline-flex p-3 bg-primary/10 rounded-lg mb-4">
              <Trophy className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-bold mb-2">Nomination Period</h4>
            <p className="text-muted-foreground text-sm mb-3">December 2025 - January 5, 2026</p>
            <p className="text-xs text-muted-foreground">Submit nominations online through our portal</p>
          </Card>

          <Card className="p-6 bg-white/50 dark:bg-white/5 border border-white/20 text-center">
            <div className="inline-flex p-3 bg-secondary/10 rounded-lg mb-4">
              <Medal className="h-6 w-6 text-secondary" />
            </div>
            <h4 className="font-bold mb-2">Jury Evaluation</h4>
            <p className="text-muted-foreground text-sm mb-3">January 6-8, 2026</p>
            <p className="text-xs text-muted-foreground">Expert jury reviews and selects winners</p>
          </Card>

          <Card className="p-6 bg-white/50 dark:bg-white/5 border border-white/20 text-center">
            <div className="inline-flex p-3 bg-accent/10 rounded-lg mb-4">
              <Star className="h-6 w-6 text-accent" />
            </div>
            <h4 className="font-bold mb-2">Award Ceremony</h4>
            <p className="text-muted-foreground text-sm mb-3">January 9-11, 2026</p>
            <p className="text-xs text-muted-foreground">Winners announced and felicitated at the expo</p>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">Ready to showcase your excellence?</p>
          <Button size="lg" variant="premium" className="btn-premium">
            Nominate Now
          </Button>
        </div>
      </div>
    </section>
  );
}
