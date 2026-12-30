import React, { useState } from 'react';
import { Code2, Palette, Database, Cloud, Terminal, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Window } from '../desktop/Window';
import { stats } from '@/data/profile';
import { cn } from '@/lib/utils';

interface Skill {
  name: string;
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
      { name: 'React/Next.js' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
      { name: 'Vue.js' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: <Terminal className="w-5 h-5" />,
    gradient: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'Node.js' },
      { name: 'Python' },
      { name: 'Express/Fastify' },
      { name: 'GraphQL' },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    icon: <Database className="w-5 h-5" />,
    gradient: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Redis' },
      { name: 'Prisma ORM' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    icon: <Cloud className="w-5 h-5" />,
    gradient: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'AWS' },
      { name: 'Docker' },
      { name: 'CI/CD' },
      { name: 'Kubernetes' },
    ],
  },
];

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
              <span>{category.name}</span>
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
              <ul className="grid grid-cols-2 gap-2">
                {currentCategory.skills.map((skill) => (
                  <li key={skill.name} className="px-3 py-2 rounded-xl bg-secondary/30 text-sm text-foreground">
                    {skill.name}
                  </li>
                ))}
              </ul>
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
          {stats.map((stat, index) => (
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
