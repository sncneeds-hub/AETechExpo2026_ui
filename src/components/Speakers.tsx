import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Users, BookOpen, Lightbulb } from 'lucide-react';

export default function Speakers() {
  const speakers = [
    {
      name: 'Dr. K. Kasturirangan',
      title: 'Former Chairman, ISRO & Member, NITI Aayog',
      expertise: 'Space Technology & Education',
      bio: 'Pioneering figure in Indian space technology and education reform',
      icon: Lightbulb
    },
    {
      name: 'Rishad Premji',
      title: 'Philanthropist & Education Advocate',
      expertise: 'Sustainable Development in Education',
      bio: 'Leading advocate for quality education across India',
      icon: Users
    },
    {
      name: 'Prof. R.A. Mashelkar',
      title: 'Distinguished Scientist & Former DG CSIR',
      expertise: 'Innovation & Research',
      bio: 'Thought leader in scientific research and innovation in education',
      icon: Lightbulb
    },
    {
      name: 'Ms. Priya Ayyar',
      title: 'CEO, Vedantu',
      expertise: 'Digital Learning & EdTech Innovation',
      bio: 'Innovator in online education and learning platforms',
      icon: BookOpen
    },
    {
      name: 'Mr. Anant Agarwal',
      title: 'Founder, NPTEL & IIT Madras',
      expertise: 'Online Education & MOOCs',
      bio: 'Pioneer of massive open online courses in India',
      icon: BookOpen
    },
    {
      name: 'Dr. Sunita Narain',
      title: 'Director, Centre for Science and Environment',
      expertise: 'Environmental Education',
      bio: 'Leading expert on sustainability and environmental awareness',
      icon: Lightbulb
    },
    {
      name: 'Shiv Nadar',
      title: 'Founder, HCL & Shiv Nadar Foundation',
      expertise: 'Technology & Social Impact',
      bio: 'Visionary entrepreneur focused on education transformation',
      icon: Users
    },
    {
      name: 'Ms. Nandini Rao',
      title: 'Principal, Delhi Public School',
      expertise: 'School Leadership & Management',
      bio: 'Innovative school leader and education administrator',
      icon: BookOpen
    }
  ];

  const sessionTopics = [
    'AI and Machine Learning in Education',
    'Digital Transformation in Schools',
    'Future of Assessment and Evaluation',
    'Teacher Development in the Digital Age',
    'Inclusive Education & Accessibility',
    'Career Guidance & Skill Development',
    'Robotics and STEM Education',
    'Virtual Reality & Immersive Learning',
    'Social-Emotional Learning',
    'Sustainable Development Goals in Education'
  ];

  return (
    <section id="speakers" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Expert Speakers & Thought Leaders</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Learn from India's leading educators, innovators, and technology experts shaping the future of education.
          </p>
        </div>

        {/* Featured Speakers */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Keynote & Featured Speakers</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {speakers.map((speaker, index) => {
              const Icon = speaker.icon;
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-primary/10 rounded-lg">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h4 className="font-bold text-lg mb-1">{speaker.name}</h4>
                  <p className="text-sm text-primary font-semibold mb-2">{speaker.title}</p>
                  <Badge variant="outline" className="mb-3">{speaker.expertise}</Badge>
                  <p className="text-sm text-muted-foreground">{speaker.bio}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Session Topics */}
        <Card className="p-8 bg-gradient-to-r from-primary/5 to-secondary/5 mb-12">
          <h3 className="text-2xl font-bold mb-6">Concurrent Session Topics</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {sessionTopics.map((topic, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="text-primary font-bold text-lg mt-1">→</span>
                <span className="text-foreground">{topic}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Session Format */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h4 className="text-xl font-bold mb-3">💬 Keynote Addresses</h4>
            <p className="text-muted-foreground">Opening and closing sessions featuring renowned thought leaders and vision-setters</p>
          </Card>
          <Card className="p-6">
            <h4 className="text-xl font-bold mb-3">🎤 Panel Discussions</h4>
            <p className="text-muted-foreground">Interactive panels with Q&A where experts discuss current education challenges and solutions</p>
          </Card>
          <Card className="p-6">
            <h4 className="text-xl font-bold mb-3">🛠️ Interactive Workshops</h4>
            <p className="text-muted-foreground">Hands-on training sessions and demonstrations of the latest tools and technologies</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
