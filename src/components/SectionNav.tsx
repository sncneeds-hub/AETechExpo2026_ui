import { ChevronRight } from 'lucide-react';

interface NavLink {
  name: string;
  href: string;
}

interface SectionNavProps {
  links: NavLink[];
  currentSection: string;
}

export default function SectionNav({ links, currentSection }: SectionNavProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap mb-8 pb-4 border-b border-border/50 overflow-x-auto scrollbar-hide">
      {links.map((link, idx) => (
        <div key={link.href} className="flex items-center gap-2">
          <a
            href={link.href}
            className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap ${ 
              currentSection === link.href.slice(1)
                ? 'bg-primary text-primary-foreground'
                : 'bg-card border border-border hover:border-primary/50 text-foreground hover:bg-primary/10'
            }`}
          >
            {link.name}
          </a>
          {idx < links.length - 1 && (
            <ChevronRight className="w-4 h-4 text-muted-foreground hidden sm:block" />
          )}
        </div>
      ))}
    </div>
  );
}
