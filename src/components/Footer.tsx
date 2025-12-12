import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-primary to-primary/95 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px), linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-white/20 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg font-heading">AE</span>
              </div>
              <div>
                <div className="font-heading font-bold text-lg">AE Tech Expo 2026</div>
                <div className="text-xs text-white/70 font-semibold">Global Academic Excellence</div>
              </div>
            </div>
            <p className="text-white/75 text-sm leading-relaxed font-medium">
              Celebrating innovation and academic achievements in education, bringing together students, schools, vendors, parents, and education leaders.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-base mb-5 tracking-tight">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#home" className="text-white/80 hover:text-accent transition-colors font-medium text-sm link-hover">Home</a></li>
              <li><a href="#about" className="text-white/80 hover:text-accent transition-colors font-medium text-sm link-hover">About Event</a></li>
              <li><a href="#visit" className="text-white/80 hover:text-accent transition-colors font-medium text-sm link-hover">Why Visit</a></li>
              <li><a href="#exhibit" className="text-white/80 hover:text-accent transition-colors font-medium text-sm link-hover">Why Exhibit</a></li>
              <li><a href="#contact" className="text-white/80 hover:text-accent transition-colors font-medium text-sm link-hover">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-base mb-5 tracking-tight">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-white/80 font-medium text-sm">Maharaja Ground, Mysore, Karnataka</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-white/80 font-medium text-sm hover:text-accent transition-colors cursor-pointer">+91 XXX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-white/80 font-medium text-sm hover:text-accent transition-colors cursor-pointer">info@aetechx2026.com</span>
              </li>
            </ul>
          </div>

          {/* Event Details & Social */}
          <div>
            <h3 className="font-heading font-bold text-base mb-5 tracking-tight">Event Details</h3>
            <div className="space-y-3 text-sm mb-6">
              <p className="text-white/80 font-medium text-sm">
                <span className="font-bold text-accent">Dates:</span> January 9-11, 2026
              </p>
              <p className="text-white/80 font-medium text-sm">
                <span className="font-bold text-accent">Time:</span> 9:00 AM - 6:00 PM
              </p>
              <p className="text-white/80 font-medium text-sm">
                <span className="font-bold text-accent">Venue:</span> Maharaja Ground
              </p>
            </div>
            {/* Social Links */}
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg group" title="Facebook">
                <Facebook className="w-5 h-5 group-hover:text-primary" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg group" title="Twitter">
                <Twitter className="w-5 h-5 group-hover:text-primary" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg group" title="Instagram">
                <Instagram className="w-5 h-5 group-hover:text-primary" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg group" title="LinkedIn">
                <Linkedin className="w-5 h-5 group-hover:text-primary" />
              </a>
            </div>
          </div>
        </div>

        {/* Section Divider */}
        <div className="section-divider my-8" />

        {/* Partner Logos */}
        <div className="mb-8">
          <h3 className="font-heading font-bold text-base text-center mb-6 tracking-tight">In Association With</h3>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-all duration-300 rounded-xl p-4 backdrop-blur-sm">
              <img src="/kupma-logo.png" alt="KUPMA Logo" className="w-12 h-12 md:w-16 md:h-16 object-contain" />
              <span className="font-semibold text-sm md:text-base">KUPMA</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-all duration-300 rounded-xl p-4 backdrop-blur-sm">
              <img src="/rupsa-logo.jpg" alt="RUPSA Logo" className="w-12 h-12 md:w-16 md:h-16 object-contain rounded-lg" />
              <span className="font-semibold text-sm md:text-base">RUPSA</span>
            </div>
          </div>
        </div>

        {/* Section Divider */}
        <div className="section-divider my-8" />

        {/* Bottom Bar */}
        <div className="text-center">
          <p className="text-white/70 font-medium text-sm flex items-center justify-center gap-2">
            &copy; {currentYear} Academic Excellence & Tech Expo. All rights reserved.
            <span className="flex items-center gap-1">• Made with <Heart className="w-4 h-4 text-accent fill-accent" /> for Education</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
