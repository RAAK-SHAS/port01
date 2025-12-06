import React, { useEffect, useState } from 'react';
import { Code2, Palette, Database, Cloud, Smartphone, Terminal } from 'lucide-react';
import { Window } from '../desktop/Window';
import { cn } from '@/lib/utils';

interface Skill {
  name: string;
  level: number;
  color?: string;
}

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: <Palette className="w-5 h-5" />,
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
    skills: [
      { name: 'AWS', level: 78 },
      { name: 'Docker', level: 82 },
      { name: 'CI/CD', level: 85 },
      { name: 'Kubernetes', level: 65 },
    ],
  },
];

const SkillBar: React.FC<{ skill: Skill; delay: number }> = ({ skill, delay }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(skill.level);
    }, delay);
    return () => clearTimeout(timer);
  }, [skill.level, delay]);

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-foreground">{skill.name}</span>
        <span className="text-primary font-medium">{skill.level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

export const SkillsWindow: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('frontend');

  const currentCategory = skillCategories.find(c => c.id === activeCategory);

  return (
    <Window id="skills" title="Skills" icon={<Code2 className="w-4 h-4" />} minWidth={500}>
      <div className="space-y-6">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200',
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
              )}
            >
              {category.icon}
              <span className="hidden sm:inline">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Skills List */}
        {currentCategory && (
          <div className="space-y-4 animate-fade-in" key={currentCategory.id}>
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              {currentCategory.icon}
              {currentCategory.name} Skills
            </h3>
            <div className="space-y-4">
              {currentCategory.skills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={index * 100} />
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Icons */}
        <div className="pt-4 border-t border-border/30">
          <h4 className="text-sm font-medium text-muted-foreground mb-3">Other Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {['Git', 'Linux', 'Figma', 'REST APIs', 'WebSockets', 'Jest', 'Cypress', 'Storybook'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-secondary/50 text-xs text-foreground hover:bg-primary/20 hover:text-primary transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="text-center p-3 rounded-lg bg-secondary/30">
            <div className="text-2xl font-bold text-primary">5+</div>
            <div className="text-xs text-muted-foreground">Years Experience</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/30">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-xs text-muted-foreground">Projects Completed</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/30">
            <div className="text-2xl font-bold text-primary">20+</div>
            <div className="text-xs text-muted-foreground">Happy Clients</div>
          </div>
        </div>
      </div>
    </Window>
  );
};
