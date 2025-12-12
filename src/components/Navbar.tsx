import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Shield } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Exhibitors', href: '#exhibitors' },
    { name: 'Awards', href: '#awards' },
    { name: 'Expo Layout', href: '#expo-layout' },
    { name: 'Partners', href: '#partners' },
    { name: 'Why Visit', href: '#why-visit' },
    { name: 'Categories', href: '#categories' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300" style={{
      background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0,0,0,0.05)'
    }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 transition-all duration-300 hover:opacity-90">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl transition-all duration-300 bg-gradient-to-br from-primary to-secondary/80 shadow-lg" style={{
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
            }}>
              <img 
                src="/ae-tech-logo.png" 
                alt="AE Tech Expo 2026" 
                className="h-12 w-12 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="flex items-center justify-center text-white font-bold text-lg" id="logo-fallback">AE</div>
            </div>
            <div className="hidden md:block">
              <h2 className="text-sm font-bold text-gray-900 leading-tight">AE Tech</h2>
              <p className="text-xs text-gray-600">Expo 2026</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-gray-800 hover:text-amber-600 px-4 py-2 rounded-lg transition-all duration-300 link-hover"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-semibold text-gray-800 hover:text-amber-600 px-4 py-2 rounded-lg transition-all duration-300 link-hover"
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {isAuthenticated ? (
              <Button 
                onClick={() => {
                  if (user?.role === 'admin') navigate('/admin/dashboard');
                  else if (user?.role === 'sales') navigate('/sales/dashboard');
                  else navigate('/dashboard');
                }}
                variant="outline"
                className="font-semibold px-4 h-10 rounded-lg transition-all duration-300" 
                size="sm"
              >
                <Shield className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            ) : null}
            
            <Button 
              onClick={() => navigate('/register')}
              className="bg-gradient-to-r from-primary to-accent hover:shadow-lg text-white font-semibold px-6 h-10 rounded-lg transition-all duration-300" 
              size="sm"
            >
              Register Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-secondary/50 rounded-lg transition-all duration-300"
          >
            {isOpen ? <X className="w-5 h-5 text-gray-800" /> : <Menu className="w-5 h-5 text-gray-800" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 space-y-1 border-t border-gray-200 animate-slide-up">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-sm font-semibold text-gray-800 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-300"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-sm font-semibold text-gray-800 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-300"
                >
                  {link.name}
                </Link>
              )
            ))}
            <div className="pt-3 space-y-3 border-t border-gray-200">
              {isAuthenticated ? (
                <Button 
                  onClick={() => {
                    setIsOpen(false);
                    if (user?.role === 'admin') navigate('/admin/dashboard');
                    else if (user?.role === 'sales') navigate('/sales/dashboard');
                    else navigate('/dashboard');
                  }}
                  variant="outline"
                  className="w-full font-semibold rounded-lg" 
                  size="sm"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              ) : null}
              
              <Button 
                onClick={() => {
                  setIsOpen(false);
                  navigate('/register');
                }}
                className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg" 
                size="sm"
              >
                Register Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
