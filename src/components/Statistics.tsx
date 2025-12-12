import { Users, Building2, Award, TrendingUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { icon: Users, value: 50000, suffix: '+', label: 'Expected Visitors', color: 'text-primary' },
  { icon: Building2, value: 200, suffix: '+', label: 'Exhibitors', color: 'text-secondary' },
  { icon: Award, value: 50, suffix: '+', label: 'Industry Leaders', color: 'text-primary' },
  { icon: TrendingUp, value: 100, suffix: '+', label: 'Workshops & Demos', color: 'text-secondary' }
];

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible]);

  return <span ref={countRef}>{count.toLocaleString()}</span>;
}

export default function Statistics() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Expo by Numbers</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of educators, innovators, and industry leaders at India's premier education and technology exhibition
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-card hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex p-4 bg-muted rounded-full mb-4">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}>
                <CountUp end={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
