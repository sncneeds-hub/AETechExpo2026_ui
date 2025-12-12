import { Card } from './ui/card';
import { Button } from './ui/button';
import { Building2, Users, BookOpen, Star, Briefcase, MapPin, Users2, Award, Zap } from 'lucide-react';

interface Partner {
  name: string;
  logo: string;
  url: string;
  category: 'knowledge' | 'association' | 'k12' | 'title_partner' | 'co_partner' | 'associate_partner' | 'diamond' | 'platinum' | 'gold' | 'silver' | 'exhibitor';
  stallSize?: string;
  members?: number;
  features?: string[];
}

interface PartnerCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  color: string;
  partners: Partner[];
  stallInfo?: string;
  memberCount?: number;
}

const allPartners: Partner[] = [
  // Knowledge Partners
  {
    name: 'NASSCOM',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/NASSCOM_Logo.svg/1200px-NASSCOM_Logo.svg.png',
    url: 'https://www.nasscom.in',
    category: 'knowledge'
  },
  {
    name: 'FICCI',
    logo: 'https://ficci.in/siteadmin/upload/Logo/FICCI_Logo.png',
    url: 'https://ficci.in',
    category: 'knowledge'
  },
  {
    name: 'CII',
    logo: 'https://www.cii.in/WebsiteFiles/File/CII%20Logo%20New.png',
    url: 'https://www.cii.in',
    category: 'knowledge'
  },
  {
    name: 'Ministry of Education',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Ministry_of_Education_India_Logo.svg/1200px-Ministry_of_Education_India_Logo.svg.png',
    url: 'https://www.education.gov.in',
    category: 'knowledge'
  },

  // Association Partners
  {
    name: 'Indian Schools Association',
    logo: 'https://images.unsplash.com/photo-1572365992253-3cb3e56dd362?w=200&h=200&fit=crop',
    url: '#',
    category: 'association'
  },
  {
    name: 'KUPMA',
    logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop',
    url: '#',
    category: 'association'
  },
  {
    name: 'RUPSA',
    logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop',
    url: '#',
    category: 'association'
  },
  {
    name: 'Digital India Association',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop',
    url: '#',
    category: 'association'
  },

  // K12 Partners
  {
    name: 'Nipunya School of Excellence',
    logo: 'https://images.unsplash.com/photo-1427504494785-f1f51a03cb15?w=200&h=200&fit=crop',
    url: '#',
    category: 'k12'
  },
  {
    name: 'Central Board of Secondary Education',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/CBSE_Logo.svg/1200px-CBSE_Logo.svg.png',
    url: 'https://cbse.gov.in',
    category: 'k12'
  },
  {
    name: 'State Education Council',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
    url: '#',
    category: 'k12'
  },
  {
    name: 'Academic Excellence Institute',
    logo: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=200&h=200&fit=crop',
    url: '#',
    category: 'k12'
  },

  // ===== PREMIUM LOCALITY PARTNERS =====
  // Title Partner (25 limit - 1 member center stall)
  {
    name: 'Title Partner',
    logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop',
    url: '#',
    category: 'title_partner',
    stallSize: 'Center Stall (Premium)',
    members: 1,
    features: ['Award & Certificate', 'Prime Location', 'Premium Branding']
  },

  // Co-Partner (15 limit - 3 members 20x20)
  {
    name: 'Co-Partner 1',
    logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop',
    url: '#',
    category: 'co_partner',
    stallSize: '20x20 meters',
    members: 3,
    features: ['Award & Certificate', 'Enhanced Visibility']
  },
  {
    name: 'Co-Partner 2',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop',
    url: '#',
    category: 'co_partner',
    stallSize: '20x20 meters',
    members: 3,
    features: ['Award & Certificate', 'Enhanced Visibility']
  },

  // Associate Partner (10 limit - 5 members 10x30 or 20x20)
  {
    name: 'Associate Partner 1',
    logo: 'https://images.unsplash.com/photo-1427504494785-f1f51a03cb15?w=200&h=200&fit=crop',
    url: '#',
    category: 'associate_partner',
    stallSize: '10x30 or 20x20 meters',
    members: 5,
    features: ['Award & Certificate', 'Displayed Throughout Expo']
  },
  {
    name: 'Associate Partner 2',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
    url: '#',
    category: 'associate_partner',
    stallSize: '10x30 or 20x20 meters',
    members: 5,
    features: ['Award & Certificate', 'Displayed Throughout Expo']
  },

  // Diamond Sponsor (5 limit - 10 members 10x20 - ₹5 Lakh)
  {
    name: 'Diamond Sponsor 1',
    logo: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=200&h=200&fit=crop',
    url: '#',
    category: 'diamond',
    stallSize: '10x20 meters',
    members: 10,
    features: ['₹5 Lakh Investment', 'Name in Award Certificate', '10 Members']
  },

  // Platinum Sponsor (3 limit - 10x20 - ₹3 Lakh)
  {
    name: 'Platinum Sponsor 1',
    logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop',
    url: '#',
    category: 'platinum',
    stallSize: '10x20 meters',
    members: 8,
    features: ['₹3 Lakh Investment', '10x20 Stall']
  },
  {
    name: 'Platinum Sponsor 2',
    logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop',
    url: '#',
    category: 'platinum',
    stallSize: '10x20 meters',
    members: 8,
    features: ['₹3 Lakh Investment', '10x20 Stall']
  },

  // Gold Sponsor (Unlimited - 10x20 - ₹2 Lakh)
  {
    name: 'Gold Sponsor 1',
    logo: 'https://images.unsplash.com/photo-1427504494785-f1f51a03cb15?w=200&h=200&fit=crop',
    url: '#',
    category: 'gold',
    stallSize: '10x20 meters',
    members: 6,
    features: ['₹2 Lakh Investment', '10x20 Stall']
  },
  {
    name: 'Gold Sponsor 2',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
    url: '#',
    category: 'gold',
    stallSize: '10x20 meters',
    members: 6,
    features: ['₹2 Lakh Investment', '10x20 Stall']
  },

  // Silver Sponsor (Unlimited - 10x10 - ₹1 Lakh - Logo Only)
  {
    name: 'Silver Sponsor 1',
    logo: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=200&h=200&fit=crop',
    url: '#',
    category: 'silver',
    stallSize: '10x10 meters',
    members: 4,
    features: ['₹1 Lakh Investment', 'Logo Display Only']
  },
  {
    name: 'Silver Sponsor 2',
    logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop',
    url: '#',
    category: 'silver',
    stallSize: '10x10 meters',
    members: 4,
    features: ['₹1 Lakh Investment', 'Logo Display Only']
  },

  // Exhibitor (10x10 - ₹80K - Treated as Silver Sponsor)
  {
    name: 'EdTech Exhibitor 1',
    logo: 'https://images.unsplash.com/photo-1427504494785-f1f51a03cb15?w=200&h=200&fit=crop',
    url: '#',
    category: 'exhibitor',
    stallSize: '10x10 meters',
    members: 2,
    features: ['₹80,000 Investment', 'Standard Exhibitor Package']
  },
  {
    name: 'EdTech Exhibitor 2',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
    url: '#',
    category: 'exhibitor',
    stallSize: '10x10 meters',
    members: 2,
    features: ['₹80,000 Investment', 'Standard Exhibitor Package']
  }
];

const partnerCategories: PartnerCategory[] = [
  {
    title: 'Knowledge Partners',
    icon: BookOpen,
    category: 'knowledge',
    color: 'from-blue-500/20 to-blue-600/20',
    partners: allPartners.filter(p => p.category === 'knowledge')
  },
  {
    title: 'Association Partners',
    icon: Users,
    category: 'association',
    color: 'from-purple-500/20 to-purple-600/20',
    partners: allPartners.filter(p => p.category === 'association')
  },
  {
    title: 'K12 Partners',
    icon: Building2,
    category: 'k12',
    color: 'from-green-500/20 to-green-600/20',
    partners: allPartners.filter(p => p.category === 'k12')
  }
];

const premiumLocalityPartners = [
  {
    title: 'Title Partners',
    category: 'title_partner',
    subtitle: 'Limit: 25 | Members: 1 | Stall: Center (Premium)',
    color: 'from-amber-600/20 to-amber-700/20',
    icon: Star,
    partners: allPartners.filter(p => p.category === 'title_partner')
  },
  {
    title: 'Co-Partners',
    category: 'co_partner',
    subtitle: 'Limit: 15 | Members: 3 | Stall: 20x20 meters',
    color: 'from-amber-500/20 to-amber-600/20',
    icon: Briefcase,
    partners: allPartners.filter(p => p.category === 'co_partner')
  },
  {
    title: 'Associate Partners',
    category: 'associate_partner',
    subtitle: 'Limit: 10 | Members: 5 | Stall: 10x30 or 20x20 meters',
    color: 'from-amber-400/20 to-amber-500/20',
    icon: Users2,
    partners: allPartners.filter(p => p.category === 'associate_partner')
  }
];

const sponsorTiers = [
  {
    title: 'Diamond Sponsors',
    category: 'diamond',
    subtitle: 'Limit: 5 | Investment: ₹5 Lakh | Members: 10 | Stall: 10x20 meters',
    color: 'from-blue-600/20 to-blue-700/20',
    icon: Star,
    partners: allPartners.filter(p => p.category === 'diamond')
  },
  {
    title: 'Platinum Sponsors',
    category: 'platinum',
    subtitle: 'Limit: 3 | Investment: ₹3 Lakh | Stall: 10x20 meters',
    color: 'from-slate-400/20 to-slate-500/20',
    icon: Zap,
    partners: allPartners.filter(p => p.category === 'platinum')
  },
  {
    title: 'Gold Sponsors',
    category: 'gold',
    subtitle: 'Unlimited | Investment: ₹2 Lakh | Stall: 10x20 meters',
    color: 'from-yellow-500/20 to-yellow-600/20',
    icon: Star,
    partners: allPartners.filter(p => p.category === 'gold')
  },
  {
    title: 'Silver Sponsors',
    category: 'silver',
    subtitle: 'Unlimited | Investment: ₹1 Lakh | Stall: 10x10 meters | Logo Display Only',
    color: 'from-gray-400/20 to-gray-500/20',
    icon: Briefcase,
    partners: allPartners.filter(p => p.category === 'silver')
  }
];

const exhibitorTiers = [
  {
    title: 'Exhibitors',
    category: 'exhibitor',
    subtitle: 'Unlimited | Investment: ₹80,000 | Stall: 10x10 meters | Standard Package',
    color: 'from-purple-500/20 to-purple-600/20',
    icon: Building2,
    partners: allPartners.filter(p => p.category === 'exhibitor')
  }
];

function PartnerLogo({ partner }: { partner: Partner }) {
  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-center h-24 bg-white/5 rounded-lg hover:bg-white/10 transition-all hover:shadow-lg hover:scale-105 p-3 border border-white/10 hover:border-primary/30"
      title={partner.name}
    >
      <img
        src={partner.logo}
        alt={partner.name}
        className="max-h-20 max-w-20 object-contain group-hover:brightness-125 transition-all"
      />
    </a>
  );
}

function PartnerCardWithDetails({ partner }: { partner: Partner }) {
  return (
    <Card className="p-6 bg-white/5 border border-white/10 hover:border-primary/30 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <img
          src={partner.logo}
          alt={partner.name}
          className="h-16 w-16 object-contain rounded"
        />
        {partner.members && (
          <div className="flex items-center gap-1 text-sm bg-primary/20 px-2 py-1 rounded-full">
            <Users2 className="h-4 w-4" />
            <span>{partner.members}</span>
          </div>
        )}
      </div>
      <h4 className="font-semibold mb-2 text-sm">{partner.name}</h4>
      {partner.stallSize && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <MapPin className="h-3 w-3" />
          {partner.stallSize}
        </div>
      )}
      {partner.features && partner.features.length > 0 && (
        <div className="space-y-1">
          {partner.features.map((feature, idx) => (
            <div key={idx} className="text-xs text-muted-foreground flex items-center gap-1">
              <Award className="h-3 w-3 text-primary" />
              {feature}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export default function Partners() {
  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* ===== MAIN HEADING ===== */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Partners & Sponsors</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Join us in partnership with leading organizations and institutions driving educational excellence
          </p>
        </div>

        {/* ===== TITLE PARTNER SECTION ===== */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-12">
            <div>
              <h3 className="text-2xl font-bold">Title Partner</h3>
              <p className="text-sm text-muted-foreground mt-1">Limit: 25 | Members: 1 | Stall: Center (Premium) | Award & Certificate</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'title_partner')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'title_partner').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Title Partner slots available</p>
          )}
        </div>

        {/* Divider */}
        <div className="border-t-2 border-white/10 my-12"></div>

        {/* ===== CO-SPONSOR SECTION ===== */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-12">
            <div>
              <h3 className="text-2xl font-bold">Co-Sponsor</h3>
              <p className="text-sm text-muted-foreground mt-1">Limit: 15 | Members: 3 | Stall: 20x20 meters | Award & Certificate</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'co_partner')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'co_partner').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Co-Sponsor slots available</p>
          )}
        </div>

        {/* Divider */}
        <div className="border-t-2 border-white/10 my-12"></div>

        {/* ===== ASSOCIATE SPONSOR SECTION ===== */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-12">
            <div>
              <h3 className="text-2xl font-bold">Associate Sponsor</h3>
              <p className="text-sm text-muted-foreground mt-1">Limit: 10 | Members: 5 | Stall: 10x30 or 20x20 meters | Award & Certificate</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'associate_partner')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'associate_partner').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Associate Sponsor slots available</p>
          )}
        </div>

        {/* Divider */}
        <div className="border-t-2 border-white/10 my-12"></div>

        {/* ===== SPONSORSHIP TIERS HEADING ===== */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <Star className="h-7 w-7 text-yellow-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Sponsors</h3>
              <p className="text-sm text-muted-foreground mt-1">Investment-based sponsorship tiers</p>
            </div>
          </div>
        </div>

        {/* ===== DIAMOND SPONSOR SECTION ===== */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-blue-600/20 rounded">
              <span className="text-sm font-semibold text-blue-600">Diamond</span>
            </div>
            <div>
              <h4 className="text-xl font-bold">Diamond Sponsors</h4>
              <p className="text-sm text-muted-foreground">Limit: 5 | Investment: ₹5 Lakh | Members: 10 | Stall: 10x20 meters</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'diamond')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'diamond').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Diamond Sponsor slots available</p>
          )}
        </div>

        {/* ===== PLATINUM SPONSOR SECTION ===== */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-slate-400/20 rounded">
              <span className="text-sm font-semibold text-slate-400">Platinum</span>
            </div>
            <div>
              <h4 className="text-xl font-bold">Platinum Sponsors</h4>
              <p className="text-sm text-muted-foreground">Limit: 3 | Investment: ₹3 Lakh | Stall: 10x20 meters</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'platinum')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'platinum').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Platinum Sponsor slots available</p>
          )}
        </div>

        {/* ===== GOLD SPONSOR SECTION ===== */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-yellow-500/20 rounded">
              <span className="text-sm font-semibold text-yellow-500">Gold</span>
            </div>
            <div>
              <h4 className="text-xl font-bold">Gold Sponsors</h4>
              <p className="text-sm text-muted-foreground">Unlimited | Investment: ₹2 Lakh | Stall: 10x20 meters</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'gold')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'gold').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Gold Sponsor slots available</p>
          )}
        </div>

        {/* ===== SILVER SPONSOR SECTION ===== */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-gray-400/20 rounded">
              <span className="text-sm font-semibold text-gray-400">Silver</span>
            </div>
            <div>
              <h4 className="text-xl font-bold">Silver Sponsors</h4>
              <p className="text-sm text-muted-foreground">Unlimited | Investment: ₹1 Lakh | Stall: 10x10 meters | Logo Display Only</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'silver')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'silver').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Silver Sponsor slots available</p>
          )}
        </div>

        {/* Divider */}
        <div className="border-t-2 border-white/10 my-12"></div>

        {/* ===== EXHIBITORS SECTION ===== */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <Building2 className="h-7 w-7 text-purple-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Exhibitors</h3>
              <p className="text-sm text-muted-foreground mt-1">Unlimited | Investment: ₹80,000 | Stall: 10x10 meters | Standard Package</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allPartners
              .filter(p => p.category === 'exhibitor')
              .map((partner, pidx) => (
                <PartnerLogo key={pidx} partner={partner} />
              ))}
          </div>
          {allPartners.filter(p => p.category === 'exhibitor').length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">Exhibitor slots available</p>
          )}

          {/* Exhibitor Benefits */}
          <Card className="mt-8 p-8 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/20">
            <div className="text-center mb-8">
              <p className="text-muted-foreground text-lg mb-6 max-w-3xl mx-auto">
                We welcome EdTech companies, educational service providers, and innovative solution creators to showcase their products and services to students, educators, parents, and institutional leaders.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-white/5 rounded-lg border border-white/10">
                <Zap className="h-8 w-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">EdTech Solutions</h4>
                <p className="text-sm text-muted-foreground">Learning platforms, educational apps, and digital tools</p>
              </div>
              <div className="text-center p-6 bg-white/5 rounded-lg border border-white/10">
                <Building2 className="h-8 w-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Service Providers</h4>
                <p className="text-sm text-muted-foreground">Academic coaching, skill development, and training services</p>
              </div>
              <div className="text-center p-6 bg-white/5 rounded-lg border border-white/10">
                <Star className="h-8 w-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Educational Products</h4>
                <p className="text-sm text-muted-foreground">Study materials, equipment, and educational resources</p>
              </div>
            </div>
            <div className="text-center pt-8 border-t border-white/10">
              <p className="text-sm text-muted-foreground mb-6">
                Want to exhibit at AE Tech Expo 2026? Register your organization now!
              </p>
              <Button size="md" variant="default">
                Become an Exhibitor
              </Button>
            </div>
          </Card>
        </div>

        {/* Featured Partner Spotlight */}
        <div className="pt-16 border-t border-white/10">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold mb-4">Featured Partner</h3>
              <p className="text-muted-foreground">
                A premier institution dedicated to academic excellence and holistic development
              </p>
            </div>

            <div className="lg:col-span-2">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1427504494785-f1f51a03cb15?w=200&h=200&fit=crop"
                      alt="Nipunya School of Excellence"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Nipunya School of Excellence Mysore</h4>
                    <p className="text-muted-foreground mb-4">
                      An institution committed to providing world-class education with a focus on academic excellence,
                      character development, and innovative teaching methodologies. Nipunya leads by example in integrating
                      technology with traditional pedagogical excellence.
                    </p>
                    <a href="#" className="text-primary font-semibold hover:underline">
                      Learn more →
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Partner With Us CTA */}
        <div className="mt-20 text-center bg-gradient-to-r from-primary/15 via-primary/10 to-secondary/15 rounded-xl p-16 border-2 border-primary/30 shadow-lg hover:shadow-xl transition-all hover:border-primary/50">
          <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Interested in Partnering With Us?</h3>
          <p className="text-base md:text-lg text-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            We welcome collaborations with educational institutions, organizations, and businesses committed to
            advancing education and technology in India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="default" className="px-8 py-6 text-base font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all">
              Become a Partner
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-6 text-base font-semibold border-2 hover:bg-primary/10 transition-all">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
