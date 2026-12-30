import React, { useState } from 'react';
import { FolderOpen, ExternalLink, Github, Search, Filter, Star, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Window } from '../desktop/Window';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  stars?: number;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'NexTalk',
    description: 'Chat application interface.',
    tags: ['React', 'Vite', 'Supabase'],
    githubUrl: 'https://github.com/RAAK-SHAS/Nextalkchatapplicationui',
  },
  {
    id: '2',
    title: 'Pulse Chat',
    description: 'Web chat app with conversations and calling screens.',
    tags: ['React', 'TypeScript', 'Supabase'],
    githubUrl: 'https://github.com/RAAK-SHAS/webChat',
  },
  {
    id: '3',
    title: 'Ghost Glow',
    description: 'A small single-page web experiment.',
    tags: ['HTML'],
    githubUrl: 'https://github.com/RAAK-SHAS/ghostGlow',
  },
  {
    id: '4',
    title: 'Portfolio OS',
    description: 'This desktop-style portfolio.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    githubUrl: 'https://github.com/RAAK-SHAS/port01',
  },
];

const allTags = [...new Set(projects.flatMap(p => p.tags))];

export const ProjectsWindow: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || project.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <Window id="projects" title="Projects" icon={<FolderOpen className="w-4 h-4" />} minWidth={300} minHeight={400}>
      <div className="space-y-4 md:space-y-5">
        {/* Search and Filter */}
        <div className="flex flex-col gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary/30 border-border/30 focus:border-primary/50 focus:ring-primary/20"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <button
              onClick={() => setSelectedTag(null)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap',
                !selectedTag 
                  ? 'bg-gradient-primary text-primary-foreground shadow-lg shadow-primary/25' 
                  : 'bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground'
              )}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap',
                  selectedTag === tag 
                    ? 'bg-gradient-primary text-primary-foreground shadow-lg shadow-primary/25' 
                    : 'bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={cn(
                  'group relative rounded-2xl overflow-hidden bg-secondary/20 border border-border/20 card-hover',
                  project.featured && 'ring-1 ring-primary/20',
                )}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Image */}
                <div className="relative h-28 sm:h-36 overflow-hidden">
                  {project.image && <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />}
                  {!project.image && (
                    <div className="w-full h-full bg-secondary/40 flex items-center justify-center">
                      <FolderOpen className="w-10 h-10 text-primary/60" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Overlay on hover */}
                  <motion.div
                    initial={false}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-end justify-end gap-3 p-3"
                  >
                    {project.liveUrl && (
                      <motion.a
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-primary text-primary-foreground shadow-lg"
                      >
                        <Eye className="w-4 h-4" />
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.githubUrl}
                        aria-label={`${project.title} on GitHub`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-secondary text-foreground shadow-lg"
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                    )}
                  </motion.div>

                  {project.featured && (
                    <Badge className="absolute top-3 right-3 bg-gradient-primary border-0 shadow-lg">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  
                  {project.stars && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-background/60 backdrop-blur-sm text-xs text-foreground">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {project.stars}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors font-display">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-primary/10 text-[10px] text-primary font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-1 text-[10px] text-muted-foreground">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <FolderOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </Window>
  );
};
