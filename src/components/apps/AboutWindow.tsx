import React from 'react';
import { User, Download, Briefcase, GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import { Window } from '../desktop/Window';
import { Button } from '@/components/ui/button';

interface TimelineItem {
  id: string;
  type: 'work' | 'education' | 'award';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
}

const timeline: TimelineItem[] = [
  {
    id: '1',
    type: 'work',
    title: 'Senior Full Stack Developer',
    organization: 'Tech Innovators Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    description: 'Leading development of enterprise applications, mentoring junior developers, and architecting scalable solutions.',
  },
  {
    id: '2',
    type: 'work',
    title: 'Full Stack Developer',
    organization: 'Digital Solutions Co.',
    location: 'Austin, TX',
    period: '2020 - 2022',
    description: 'Built and maintained multiple client projects using React, Node.js, and AWS services.',
  },
  {
    id: '3',
    type: 'education',
    title: 'B.S. Computer Science',
    organization: 'University of Technology',
    location: 'Boston, MA',
    period: '2016 - 2020',
    description: 'Graduated with honors. Focus on software engineering and distributed systems.',
  },
  {
    id: '4',
    type: 'award',
    title: 'Best Innovation Award',
    organization: 'TechCon 2023',
    location: 'Virtual',
    period: '2023',
    description: 'Recognized for developing an AI-powered accessibility tool.',
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'work':
      return <Briefcase className="w-4 h-4" />;
    case 'education':
      return <GraduationCap className="w-4 h-4" />;
    case 'award':
      return <Award className="w-4 h-4" />;
    default:
      return <Briefcase className="w-4 h-4" />;
  }
};

export const AboutWindow: React.FC = () => {
  return (
    <Window id="about" title="About Me" icon={<User className="w-4 h-4" />} minWidth={300}>
      <div className="space-y-6">
        {/* Profile Section */}
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-shrink-0 mx-auto sm:mx-0">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-purple-500 p-1">
              <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                <span className="text-2xl sm:text-4xl font-bold text-primary">JD</span>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <h2 className="text-xl font-bold text-foreground">John Doe</h2>
              <p className="text-primary">Senior Full Stack Developer</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Passionate developer with 5+ years of experience building web applications. 
              I specialize in creating scalable, user-friendly solutions using modern technologies. 
              When I'm not coding, you'll find me exploring new tech, contributing to open source, 
              or enjoying outdoor adventures.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button variant="default" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Download Resume
              </Button>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Experience & Education</h3>
          <div className="relative space-y-4 pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-border">
            {timeline.map((item) => (
              <div key={item.id} className="relative group">
                <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-secondary border-2 border-primary flex items-center justify-center group-hover:bg-primary transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-primary-foreground" />
                </div>
                <div className="p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-primary">{getIcon(item.type)}</span>
                      <h4 className="font-medium text-foreground">{item.title}</h4>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span>{item.organization}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {['AWS Solutions Architect', 'Google Cloud Professional', 'Meta React Developer', 'MongoDB Developer'].map((cert) => (
              <div
                key={cert}
                className="p-3 rounded-lg bg-secondary/30 flex items-center gap-2"
              >
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
};
