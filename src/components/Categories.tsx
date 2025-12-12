import { GraduationCap, Laptop, BookOpen, Brain, Palette, Beaker, Calculator, Globe } from 'lucide-react';

const categories = [
  { icon: GraduationCap, name: 'Curriculum Excellence' },
  { icon: Laptop, name: 'Digital Learning Platforms' },
  { icon: BookOpen, name: 'Educational Content' },
  { icon: Brain, name: 'Artificial Intelligence' },
  { icon: Palette, name: 'Creative Development' },
  { icon: Beaker, name: 'Science & Technology' },
  { icon: Calculator, name: 'Professional Certifications' },
  { icon: Globe, name: 'International Education' },
];

export default function Categories() {
  return (
    <section id="categories" className="py-16 md:py-24 section-categories">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-gradient mb-6">
            Exhibition Categories
          </h2>
          <p className="text-xs md:text-sm text-foreground/70 font-medium leading-relaxed">
            Explore diverse sectors of education and technology innovation
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg p-5 md:p-6 text-center cursor-pointer transition-all duration-300 stagger-item border border-primary/20 bg-gradient-to-br from-card to-card/80 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/20"
            >
              <div className="relative z-10 flex flex-col items-center h-full justify-center">
                <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
                  <category.icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-bold text-xs md:text-sm font-heading text-foreground group-hover:text-primary transition-colors duration-300 leading-snug">
                  {category.name}
                </h3>
              </div>
              
              {/* Subtle hover background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
