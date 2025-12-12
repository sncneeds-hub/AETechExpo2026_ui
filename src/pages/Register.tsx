import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Award, GraduationCap, Crown, ArrowRight, Store } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();

  const registrationOptions = [
    {
      path: '/register/vendor',
      label: 'Vendor Stall',
      icon: Store,
      description: 'Showcase your products and services to educators and institutions',
      color: 'from-blue-500 to-blue-600'
    },
    {
      path: '/register/award',
      label: 'Award Nomination',
      icon: Award,
      description: 'Nominate your institution or individual for academic excellence awards',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      path: '/register/academic-showcase',
      label: 'Academic Showcase',
      icon: GraduationCap,
      description: 'Present innovative projects and academic achievements',
      color: 'from-green-500 to-green-600'
    },
    {
      path: '/register/vip-visitor',
      label: 'VIP Visitor Pass',
      icon: Crown,
      description: 'Get exclusive access to all events and networking sessions',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 mt-20 py-8 sm:py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="space-y-3 pb-8">
            <CardTitle className="text-2xl sm:text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Register for AE Tech Expo 2026
            </CardTitle>
            <CardDescription className="text-center text-sm sm:text-base">
              📅 January 9-11, 2026 | 📍 Maharaja Ground, Mysore
            </CardDescription>
            <p className="text-center text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
              Choose your registration category to get started
            </p>
          </CardHeader>
          <CardContent className="pt-8 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {registrationOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <Card 
                    key={option.path}
                    className="relative overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
                    onClick={() => navigate(option.path)}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
                    <CardHeader className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${option.color} flex items-center justify-center`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                      <CardTitle className="text-xl">{option.label}</CardTitle>
                      <CardDescription className="text-sm mt-2">
                        {option.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="relative">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                        Register Now
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center space-y-3">
          <p className="text-sm text-muted-foreground font-medium">
            Need assistance with registration?
          </p>
          <p className="text-sm space-x-2">
            <span>📧</span>
            <a href="mailto:info@aetechexpo.com" className="text-primary hover:underline font-medium">
              info@aetechexpo.com
            </a>
            <span>|</span>
            <span>📞</span>
            <a href="tel:+919876543210" className="text-primary hover:underline font-medium">
              +91 98765 43210
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
