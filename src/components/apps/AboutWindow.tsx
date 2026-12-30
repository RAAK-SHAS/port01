import React from 'react';
import { User, Download, Briefcase, GraduationCap, Award, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { Window } from '../desktop/Window';
import { profile, timeline, certifications } from '@/data/profile';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const getIcon = (type: string) => {
  switch (type) {
    case 'work': return <Briefcase className="w-4 h-4" />;
    case 'education': return <GraduationCap className="w-4 h-4" />;
    case 'award': return <Award className="w-4 h-4" />;
    default: return <Briefcase className="w-4 h-4" />;
  }
};

const getGradient = (type: string) => {
  switch (type) {
    case 'work': return 'from-cyan-500 to-blue-500';
    case 'education': return 'from-violet-500 to-purple-500';
    case 'award': return 'from-amber-500 to-orange-500';
    default: return 'from-cyan-500 to-blue-500';
  }
};

export const AboutWindow: React.FC = () => {
  return (
    <Window id="about" title="About Me" icon={<User className="w-4 h-4" />} minWidth={300}>
      <div className="space-y-6">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <div className="flex-shrink-0 mx-auto sm:mx-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-accent p-1 shadow-glow"
            >
              <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                <span className="text-2xl sm:text-4xl font-bold text-primary font-display">{profile.name[0]}</span>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <h2 className="text-xl font-bold text-foreground font-display">{profile.name}</h2>
              <p className="text-primary font-medium">{profile.role}</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              I build web apps with React and TypeScript. Have a look through the Projects window
              to see what I have been working on.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {profile.resumeUrl && (
                <Button asChild size="sm" className="gap-2 bg-gradient-primary hover:opacity-90">
                  <a href={profile.resumeUrl} download>
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        {timeline.length > 0 && <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground font-display">Experience & Education</h3>
          <div className="relative space-y-4 pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-primary/50 before:to-transparent">
            {timeline.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative group"
              >
                <div className={cn(
                  "absolute -left-6 top-1 w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center transition-all group-hover:scale-125",
                  `bg-gradient-to-r ${getGradient(item.type)}`
                )}>
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all border border-transparent hover:border-primary/10"
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-primary">{getIcon(item.type)}</span>
                      <h4 className="font-medium text-foreground">{item.title}</h4>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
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
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>}

        {/* Certifications */}
        {certifications.length > 0 && <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground font-display">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                whileHover={{ scale: 1.03 }}
                className="p-3 rounded-lg bg-secondary/30 flex items-center gap-3 border border-transparent hover:border-primary/10 transition-all cursor-default"
              >
                <div className={cn('w-8 h-8 rounded-lg bg-gradient-to-r flex items-center justify-center flex-shrink-0', cert.color)}>
                  <Award className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-foreground">{cert.name}</span>
              </motion.div>
            ))}
          </div>
        </div>}
      </div>
    </Window>
  );
};
