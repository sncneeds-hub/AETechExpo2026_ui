// 🚀 Fully Responsive Hero Component (Optimized for 1920px & Mobile)
// Option C + Ultrawide Fix + Smooth Scaling + Better Alignment
// Logic untouched — only layout and responsiveness improved

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Users,
} from "lucide-react";
import { Card } from "./ui/card";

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
    description:
      "Join us for the biggest Academic Excellence Exhibition & Technology Summit of 2026.",
    bgGradient: "from-primary via-primary/90 to-primary/80",
  },
  {
    title: "Connect with Leading Educators",
    subtitle: "Network with Industry Pioneers",
    description:
      "Meet top educators, technology providers, and academic institutions. Discover solutions that transform learning experiences.",
    bgGradient: "from-secondary via-secondary/90 to-secondary/80",
  },
  {
    title: "Experience the Future of Education",
    subtitle: "Explore Innovative Solutions",
    description:
      "Hands-on demonstrations, interactive workshops, and live presentations featuring the latest in educational technology.",
    bgGradient: "from-primary/90 via-secondary/80 to-primary/70",
  },
];

export default function Hero() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto slide
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Keyboard navigation
  useEffect(() => {
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();

      setIsPaused(true);
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => setIsPaused(false), 3000);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  // Touch swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return setIsPaused(false);
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 60) prevSlide();
    if (diff < -60) nextSlide();
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[75vh] sm:min-h-[80vh] lg:min-h-[90vh] overflow-hidden pt-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slider */}
      <div
        className="relative w-full h-[65vh] sm:h-[70vh] lg:h-[85vh]"
        role="region"
        aria-label="Hero slider"
      >
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className={`h-full bg-gradient-to-br ${slide.bgGradient}`}>
              <div className="mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-12 h-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-20">
                
                {/* LEFT SIDE */}
                <div className="text-center lg:text-left text-white flex-1 space-y-4 sm:space-y-6 pt-4">
                  <h1 className="font-bold leading-tight text-[clamp(2rem,5vw,4.5rem)]">
                    AE TECH{" "}
                    <span className="text-transparent bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text">
                      X
                    </span>
                  </h1>

                  <h2 className="font-semibold text-[clamp(1.2rem,4vw,2.2rem)]">
                    2026
                  </h2>
                  <p className="opacity-90 text-[clamp(0.85rem,2.5vw,1.2rem)]">
                    Academic Excellence & Technology Expo
                  </p>

                  {/* Logos */}
                  <div className="flex justify-center lg:justify-start gap-[clamp(1rem,3vw,3rem)] pt-6">
                    <img
                      src="/RUPSA.jpg"
                      className="w-[clamp(70px,8vw,120px)] h-[clamp(70px,8vw,120px)] rounded-full shadow-lg"
                      alt="RUPSA"
                      loading="lazy"
                    />
                    <img
                      src="/KUPMA.jpg"
                      className="w-[clamp(70px,8vw,120px)] h-[clamp(70px,8vw,120px)] rounded-full shadow-lg"
                      alt="KUPMA"
                      loading="lazy"
                    />
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2">
                    {["CONFERENCE", "EXPO", "AWARDS", "WORKSHOPS"].map(
                      (b, i) => (
                        <span
                          key={i}
                          className="px-4 py-1.5 text-[clamp(0.7rem,2vw,0.9rem)] bg-white/10 border border-white/20 backdrop-blur-md rounded-full text-white tracking-wider"
                        >
                          {b}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex-1 max-w-xl text-white space-y-4 text-center lg:text-left">
                  <h3 className="uppercase font-semibold tracking-widest text-yellow-300 text-[clamp(0.8rem,2.5vw,1.1rem)]">
                    {slide.subtitle}
                  </h3>

                  <h1 className="font-bold text-yellow-300 leading-tight text-[clamp(1.5rem,4vw,2.7rem)]">
                    {slide.title}
                  </h1>

                  <p className="opacity-90 text-[clamp(0.9rem,2vw,1.1rem)]">
                    {slide.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full">
                    <button
                      onClick={() => navigate("/register")}
                      className="w-full sm:w-auto px-8 py-3 rounded-full font-bold text-[clamp(0.8rem,2vw,1rem)] bg-white text-black shadow-lg"
                    >
                      Register as Visitor{" "}
                      <ArrowRight className="inline w-4 h-4 ml-1" />
                    </button>

                    <button className="w-full sm:w-auto px-8 py-3 rounded-full font-bold text-[clamp(0.8rem,2vw,1rem)] border border-white/40 text-white">
                      Learn More
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-black/30 backdrop-blur-md"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-black/30 backdrop-blur-md"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* INFO CARDS */}
      <div className="mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-12 -mt-14 relative z-20 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          
          {/* Dates */}
          <Card className="p-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl flex items-start gap-4">
            <Calendar className="text-yellow-300 w-8 h-8" />
            <div>
              <h3 className="font-bold text-white text-[clamp(1rem,2.3vw,1.3rem)]">
                Event Dates
              </h3>
              <p className="text-gray-300 text-sm">Jan 9, 10 & 11, 2026</p>
            </div>
          </Card>

          {/* Venue */}
          <Card className="p-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl flex items-start gap-4">
            <MapPin className="text-blue-300 w-8 h-8" />
            <div>
              <h3 className="font-bold text-white text-[clamp(1rem,2.3vw,1.3rem)]">
                Venue
              </h3>
              <p className="text-gray-300 text-sm">Maharaja Ground, Mysore</p>
            </div>
          </Card>

          {/* Footfall */}
          <Card className="p-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl text-center flex flex-col items-center">
            <Users className="text-green-300 w-8 h-8" />
            <h3 className="font-bold text-white mt-2 text-[clamp(1rem,2.3vw,1.3rem)]">
              Expected Footfall
            </h3>
            <p className="text-transparent bg-gradient-to-r from-yellow-300 to-pink-500 bg-clip-text text-[clamp(2rem,5vw,3rem)] font-black">
              50,000+
            </p>
          </Card>

        </div>
      </div>
    </section>
  );
}
