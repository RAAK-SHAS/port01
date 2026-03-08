import React, { useEffect, useState } from 'react';
import { Code2, Palette, Database, Cloud, Terminal, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Window } from '../desktop/Window';
import { cn } from '@/lib/utils';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  skills: Skill[];
  gradient: string;
}

const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: <Palette className="w-5 h-5" />,
    gradient: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'React/Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Vue.js', level: 75 },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: <Terminal className="w-5 h-5" />,
    gradient: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Python', level: 82 },
      { name: 'Express/Fastify', level: 85 },
      { name: 'GraphQL', level: 78 },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    icon: <Database className="w-5 h-5" />,
    gradient: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 82 },
      { name: 'Redis', level: 75 },
      { name: 'Prisma ORM', level: 88 },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    icon: <Cloud className="w-5 h-5" />,
    gradient: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'AWS', level: 78 },
      { name: 'Docker', level: 82 },
      { name: 'CI/CD', level: 85 },
      { name: 'Kubernetes', level: 65 },
    ],
  },
];

const SkillBar: React.FC<{ skill: Skill; delay: number; gradient: string }> = ({ skill, delay, gradient }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(skill.level), delay);
    return () => clearTimeout(timer);
  }, [skill.level, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: delay / 1000, duration: 0.4 }}
      className="space-y-2"
    >
      <div className="flex justify-between text-sm">
        <span className="text-foreground font-medium">{skill.name}</span>
        <motion.span
          className="text-primary font-bold font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay / 1000 + 0.3 }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="h-3 rounded-full overflow-hidden bg-secondary/50">
        <div
          className={cn('h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden bg-gradient-to-r', gradient)}
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer" />
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsWindow: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('frontend');
  const currentCategory = skillCategories.find(c => c.id === activeCategory);

  return (
    <Window id="skills" title="Skills" icon={<Code2 className="w-4 h-4" />} minWidth={300}>
      <div className="space-y-6">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {skillCategories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                activeCategory === category.id
                  ? cn('bg-gradient-to-r text-white shadow-lg', category.gradient)
                  : 'bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
              )}
            >
              {category.icon}
              <span className="hidden sm:inline">{category.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Skills List */}
        <AnimatePresence mode="wait">
          {currentCategory && (
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className={cn('p-2 rounded-lg bg-gradient-to-r', currentCategory.gradient)}>
                  {currentCategory.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground font-display">
                  {currentCategory.name} Skills
                </h3>
              </div>
              <div className="space-y-4">
                {currentCategory.skills.map((skill, index) => (
                  <SkillBar 
                    key={`${currentCategory.id}-${skill.name}`}
                    skill={skill} 
                    delay={index * 150} 
                    gradient={currentCategory.gradient}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tech Stack Icons */}
        <div className="pt-5 border-t border-border/20">
          <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Other Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {['Git', 'Linux', 'Figma', 'REST APIs', 'WebSockets', 'Jest', 'Cypress', 'Storybook'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-3 py-2 rounded-xl bg-secondary/30 text-sm text-foreground hover:bg-primary/20 hover:text-primary transition-colors duration-300 cursor-default border border-transparent hover:border-primary/20"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 pt-4">
          {[
            { value: '5+', label: 'Years Experience', gradient: 'from-cyan-500 to-blue-500' },
            { value: '50+', label: 'Projects Completed', gradient: 'from-violet-500 to-purple-500' },
            { value: '20+', label: 'Happy Clients', gradient: 'from-emerald-500 to-teal-500' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, type: 'spring', bounce: 0.4 }}
              whileHover={{ y: -4 }}
              className="text-center p-4 rounded-2xl bg-secondary/20 border border-border/20 card-hover"
            >
              <div className={cn('text-2xl sm:text-3xl font-bold bg-gradient-to-r bg-clip-text text-transparent font-display', stat.gradient)}>
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Window>
  );
};
