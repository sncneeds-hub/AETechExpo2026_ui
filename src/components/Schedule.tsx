import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Clock, MapPin } from 'lucide-react';

export default function Schedule() {
  const scheduleData = [
    {
      day: 'Day 1 - January 9, 2026',
      date: 'Thursday',
      events: [
        {
          time: '9:00 AM - 10:00 AM',
          title: 'Registration & Welcome Coffee',
          venue: 'Main Lobby',
          type: 'Registration'
        },
        {
          time: '10:00 AM - 11:00 AM',
          title: 'Inaugural Ceremony & Keynote Address',
          venue: 'Main Auditorium',
          type: 'Keynote',
          speaker: 'Dr. K. Kasturirangan'
        },
        {
          time: '11:15 AM - 1:00 PM',
          title: 'Exhibition Opens - Exhibitor Walkthrough',
          venue: 'Exhibition Hall A & B',
          type: 'Exhibition'
        },
        {
          time: '1:00 PM - 2:00 PM',
          title: 'Lunch Break',
          venue: 'Cafeteria',
          type: 'Break'
        },
        {
          time: '2:00 PM - 3:30 PM',
          title: 'Parallel Sessions: AI in Education, Digital Transformation',
          venue: 'Multiple Rooms',
          type: 'Session'
        },
        {
          time: '3:30 PM - 4:00 PM',
          title: 'Tea Break',
          venue: 'Cafeteria',
          type: 'Break'
        },
        {
          time: '4:00 PM - 5:30 PM',
          title: 'Expert Panel: Future of Education',
          venue: 'Main Auditorium',
          type: 'Panel'
        },
        {
          time: '6:00 PM - 8:00 PM',
          title: 'Networking Reception & Cocktail',
          venue: 'Terrace Garden',
          type: 'Networking'
        }
      ]
    },
    {
      day: 'Day 2 - January 10, 2026',
      date: 'Friday',
      events: [
        {
          time: '8:30 AM - 9:30 AM',
          title: 'Morning Session: Robotics & STEM Education',
          venue: 'Main Auditorium',
          type: 'Session'
        },
        {
          time: '9:30 AM - 1:00 PM',
          title: 'Exhibition Open - Live Demonstrations',
          venue: 'Exhibition Hall A & B',
          type: 'Exhibition'
        },
        {
          time: '11:00 AM - 12:00 PM',
          title: 'Workshop: Virtual Reality in Learning',
          venue: 'Tech Lab',
          type: 'Workshop'
        },
        {
          time: '1:00 PM - 2:00 PM',
          title: 'Lunch Break',
          venue: 'Cafeteria',
          type: 'Break'
        },
        {
          time: '2:00 PM - 3:30 PM',
          title: 'Parallel Sessions: EdTech Innovation, School Management',
          venue: 'Multiple Rooms',
          type: 'Session'
        },
        {
          time: '3:30 PM - 5:00 PM',
          title: 'Student Showcase: Academic Excellence Awards',
          venue: 'Main Auditorium',
          type: 'Awards'
        },
        {
          time: '5:00 PM - 6:00 PM',
          title: 'Exhibition Closes for Day',
          venue: 'Exhibition Hall A & B',
          type: 'Event'
        },
        {
          time: '7:00 PM - 9:00 PM',
          title: 'Gala Dinner & Awards Ceremony',
          venue: 'Grand Ballroom',
          type: 'Gala'
        }
      ]
    },
    {
      day: 'Day 3 - January 11, 2026',
      date: 'Saturday',
      events: [
        {
          time: '9:00 AM - 1:00 PM',
          title: 'Final Exhibition Day - Meet Exhibitors',
          venue: 'Exhibition Hall A & B',
          type: 'Exhibition'
        },
        {
          time: '10:00 AM - 11:00 AM',
          title: 'Workshop: Sustainable Education Practices',
          venue: 'Seminar Hall',
          type: 'Workshop'
        },
        {
          time: '11:30 AM - 12:30 PM',
          title: 'Expert Talk: Global Education Trends',
          venue: 'Main Auditorium',
          type: 'Talk'
        },
        {
          time: '1:00 PM - 2:00 PM',
          title: 'Lunch & Closing Remarks',
          venue: 'Cafeteria & Main Auditorium',
          type: 'Closing'
        },
        {
          time: '2:00 PM',
          title: 'Expo Officially Concludes',
          venue: 'Maharaja Ground',
          type: 'Event'
        }
      ]
    }
  ];

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'Registration': 'bg-blue-100 text-blue-800',
      'Keynote': 'bg-purple-100 text-purple-800',
      'Exhibition': 'bg-green-100 text-green-800',
      'Break': 'bg-gray-100 text-gray-800',
      'Session': 'bg-yellow-100 text-yellow-800',
      'Panel': 'bg-red-100 text-red-800',
      'Networking': 'bg-pink-100 text-pink-800',
      'Workshop': 'bg-indigo-100 text-indigo-800',
      'Awards': 'bg-orange-100 text-orange-800',
      'Gala': 'bg-rose-100 text-rose-800',
      'Talk': 'bg-cyan-100 text-cyan-800',
      'Closing': 'bg-teal-100 text-teal-800',
      'Event': 'bg-slate-100 text-slate-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <section id="schedule" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Event Schedule</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Three days of inspiring talks, interactive workshops, and networking opportunities at Maharaja Ground, Mysore
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
            <Calendar className="h-5 w-5" />
            <span>January 9-11, 2026</span>
            <span>•</span>
            <MapPin className="h-5 w-5" />
            <span>Maharaja Ground, Mysore</span>
          </div>
        </div>

        {/* Schedule Timeline */}
        <div className="space-y-12">
          {scheduleData.map((daySchedule, dayIndex) => (
            <div key={dayIndex} className="space-y-6">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex-1 h-1 bg-gradient-to-r from-primary to-secondary"></div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold">{daySchedule.day}</h3>
                  <p className="text-muted-foreground">{daySchedule.date}</p>
                </div>
                <div className="flex-1 h-1 bg-gradient-to-l from-primary to-secondary"></div>
              </div>

              <div className="grid gap-4">
                {daySchedule.events.map((event, eventIndex) => (
                  <Card key={eventIndex} className="p-6 hover:shadow-md transition-shadow">
                    <div className="flex gap-4 md:gap-8">
                      <div className="min-w-fit">
                        <div className="flex items-center gap-2 text-primary font-semibold mb-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{event.time}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h4 className="text-lg font-semibold">{event.title}</h4>
                            {event.speaker && (
                              <p className="text-sm text-muted-foreground">Speaker: {event.speaker}</p>
                            )}
                          </div>
                          <Badge className={getTypeColor(event.type)}>
                            {event.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{event.venue}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Info */}
        <Card className="mt-16 p-8 bg-muted">
          <h3 className="text-xl font-bold mb-4">Important Information</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">📍 Location</p>
              <p className="font-semibold">Maharaja Ground, Mysore</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">🕐 Hours</p>
              <p className="font-semibold">9:00 AM - 6:00 PM</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">🎫 Registration</p>
              <p className="font-semibold">Available from 8:30 AM</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
