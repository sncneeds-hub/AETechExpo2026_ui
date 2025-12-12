import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ChevronLeft, ChevronRight, ArrowRight, Users, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface HeroSlide {
  title: string;
  subtitle: string;
  description: string;
  bgGradient: string;
}

const heroSlides: HeroSlide[] = [
  {
    title: "Academic Excellence & Tech Expo 2026",
    subtitle: "Where Innovation Meets Education",
    description: "Join us for the biggest Academic Excellence Exhibition & Technology Summit of 2026.",
    bgGradient: "from-primary via-primary/90 to-primary/80"
  },
  {
    title: "Connect with Leading Educators",
    subtitle: "Network with Industry Pioneers",
    description: "Meet top educators, technology providers, and academic institutions. Discover solutions that transform learning experiences.",
    bgGradient: "from-secondary via-secondary/90 to-secondary/80"
  },
  {
    title: "Experience the Future of Education",
    subtitle: "Explore Innovative Solutions",
    description: "Hands-on demonstrations, interactive workshops, and live presentations featuring the latest in educational technology.",
    bgGradient: "from-primary/90 via-secondary/80 to-primary/70"
  }
];

export default function Hero() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-advance timer
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Keyboard navigation (Arrow keys for accessibility)
  useEffect(() => {
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
        setIsPaused(true);
        // Clear existing timer if any
        if (resumeTimer) clearTimeout(resumeTimer);
        // Auto-resume after 3 seconds of keyboard inactivity
        resumeTimer = setTimeout(() => setIsPaused(false), 3000);
      }
      if (e.key === 'ArrowRight') {
        nextSlide();
        setIsPaused(true);
        // Clear existing timer if any
        if (resumeTimer) clearTimeout(resumeTimer);
        // Auto-resume after 3 seconds of keyboard inactivity
        resumeTimer = setTimeout(() => setIsPaused(false), 3000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (resumeTimer) clearTimeout(resumeTimer);
    };
  }, []);

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    // Pause auto-advance when user starts swiping
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) {
      // Resume auto-advance if touch was cancelled
      setIsPaused(false);
      return;
    }
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    // Swipe right (previous)
    if (diff > 60) prevSlide();
    // Swipe left (next)
    if (diff < -60) nextSlide();
    touchStartX.current = null;
    // Resume auto-advance after swipe
    setIsPaused(false);
  };

  return (
    <section
      id="home"
      className="hero-section relative min-h-[600px] pt-16 sm:pt-18 md:pt-20 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* SLIDER */}
      <div className="relative h-[520px] sm:h-[560px] md:h-[620px] lg:h-[700px] xl:h-[750px] overflow-hidden" role="region" aria-label="Hero slider">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            role="group"
            aria-label={`Slide ${index + 1} of ${heroSlides.length}: ${slide.title}`}
          >
            <div className={`h-full bg-gradient-to-br ${slide.bgGradient} flex items-center justify-center relative`}>
              <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
                {/* LEFT SIDE TEXT */}
                <div className="text-center lg:text-left text-white space-y-3 sm:space-y-6 md:space-y-8 flex-1">
                  <h1 className="hero-title-gradient font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl animate-slide-up leading-tight">
                    AE TECH <span className="text-transparent bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text">X</span>
                  </h1>

                  <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">2026</h2>
                  <p className="text-sm sm:text-base md:text-lg opacity-90">Academic Excellence & Technology Expo</p>

                  {/* Logos */}
                  <div className="flex justify-center lg:justify-start gap-6 sm:gap-6 pt-10">
                    <img src="/RUPSA.jpg" className="h-40 w-40 sm:h-28 sm:w-28 rounded-full shadow-lg hover:shadow-xl transition-shadow" alt="RUPSA" />
                    <img src="/KUPMA.jpg" className="h-40 w-40 sm:h-28 sm:w-28 rounded-full shadow-lg hover:shadow-xl transition-shadow" alt="KUPMA" />
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-3">
                    {["CONFERENCE", "EXPO", "AWARDS", "WORKSHOPS"].map((b, i) => (
                      <span key={i} className="px-3 py-1.5 bg-gradient-to-r from-white/15 to-white/10 backdrop-blur-lg border border-white/30 rounded-full hover:from-white/25 hover:to-white/20 hover:border-white/50 transition-all duration-300 text-xs font-bold tracking-wider shadow-lg hover:shadow-xl hover:shadow-white/20 transform hover:scale-105 cursor-pointer">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* RIGHT SLIDE TEXT */}
                <div className="max-w-xl text-white space-y-4 animate-fade-in flex-1">
                  <div className="space-y-2">
                    <h3 className="text-xs md:text-sm uppercase tracking-widest opacity-90 font-semibold text-yellow-300">{slide.subtitle}</h3>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-yellow-300">
                      <span className="highlight-warm">{slide.title.split(' ')[0]}</span>
                      {slide.title.split(' ').length > 1 && (
                        <>
                          {' '}
                          <span className="highlight-cool">{slide.title.split(' ').slice(1).join(' ')}</span>
                        </>
                      )}
                    </h1>
                  </div>
                  <p className="text-xs sm:text-sm opacity-90 leading-relaxed">{slide.description}</p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button className="btn-cta-primary justify-center sm:justify-start gap-2 font-bold text-sm sm:text-base py-3 sm:py-2 px-6 sm:px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={() => navigate('/register')}>
                      Register as Visitor
                      <ArrowRight className="w-5 h-5 icon-rotate" />
                    </button>
                    <button className="btn-cta-secondary justify-center sm:justify-start gap-2 font-bold text-sm sm:text-base py-3 sm:py-2 px-6 sm:px-8 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-xl">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* ARROWS */}
        <button
          onClick={prevSlide}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-white bg-gradient-to-br from-primary/40 to-primary/20 hover:from-primary/60 hover:to-primary/40 p-3 rounded-full transition-all duration-300 z-20 hover:scale-110 backdrop-blur-md border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl hover:shadow-primary/30"
          aria-label="Previous slide"
        >
          <ChevronLeft size={26} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-white bg-gradient-to-br from-secondary/40 to-secondary/20 hover:from-secondary/60 hover:to-secondary/40 p-3 rounded-full transition-all duration-300 z-20 hover:scale-110 backdrop-blur-md border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl hover:shadow-secondary/30"
          aria-label="Next slide"
        >
          <ChevronRight size={26} />
        </button>

        {/* SLIDER DOTS */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`rounded-full transition-all cursor-pointer ${
                i === currentSlide ? 'bg-white w-8 h-2.5' : 'bg-white/50 w-2.5 h-2.5 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* INFO CARDS - GLASSMORPHISM */}
<div className="container mx-auto px-4 -mt-8 sm:-mt-12 md:-mt-16 relative z-20 pb-8">
  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">

    {/* Event Dates */}
    <Card className="card-glass-morph group cursor-pointer hover-lift flex items-start p-4 md:p-6">
      <div className="p-3 bg-gradient-to-br from-yellow-500/30 to-orange-500/20 rounded-xl group-hover:from-yellow-500/40 group-hover:to-orange-500/30 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/30">
        <Calendar className="card-icon-yellow w-6 h-6 icon-float-subtle" />
      </div>
      <div className="ml-4">
        <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-yellow-300 transition-colors">
          Event Dates
        </h3>
        <p className="text-muted-foreground text-xs sm:text-sm font-medium">
          Jan 9, 10 & 11, 2026
        </p>
      </div>
    </Card>

    {/* Venue */}
    <Card className="card-glass-morph group cursor-pointer hover-lift flex items-start p-4 md:p-6">
      <div className="p-3 bg-gradient-to-br from-blue-500/30 to-cyan-500/20 rounded-xl group-hover:from-blue-500/40 group-hover:to-cyan-500/30 transition-all duration-300 shadow-lg group-hover:shadow-blue-500/30">
        <MapPin className="card-icon-blue w-6 h-6 icon-float-subtle" />
      </div>
      <div className="ml-4">
        <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors">
          Venue
        </h3>
        <p className="text-muted-foreground text-xs sm:text-sm font-medium">
          Maharaja Ground, Mysore
        </p>
      </div>
    </Card>

    {/* Expected Footfall */}
    <Card className="card-glass-morph group cursor-pointer hover-lift flex flex-col items-center justify-center text-center p-6 sm:col-span-2 md:col-span-1">
      <div className="p-3 bg-gradient-to-br from-green-500/30 to-emerald-500/20 rounded-xl group-hover:from-green-500/40 group-hover:to-emerald-500/30 transition-all duration-300 shadow-lg group-hover:shadow-green-500/30">
        <Users className="card-icon-green w-6 h-6 icon-pulse" />
      </div>
      <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-emerald-300 transition-colors mt-3">
        Expected Footfall
      </h3>
      <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent neon-glow">
        50,000+
      </p>
    </Card>

  </div>
</div>

    </section>
  );
}
