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
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  stars?: number;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration, inventory management, and real-time analytics.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    stars: 128,
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates, drag-and-drop, and team features.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&q=80',
    tags: ['TypeScript', 'React', 'Firebase', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    stars: 89,
  },
  {
    id: '3',
    title: 'AI Chat Interface',
    description: 'Modern chat application powered by AI with natural language processing capabilities.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80',
    tags: ['Next.js', 'OpenAI', 'Prisma', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    stars: 256,
  },
  {
    id: '4',
    title: 'Portfolio Dashboard',
    description: 'Investment tracking dashboard with real-time stock data and portfolio analytics.',
    image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=400&q=80',
    tags: ['Vue.js', 'D3.js', 'Express', 'WebSocket'],
    liveUrl: '#',
    githubUrl: '#',
    stars: 67,
  },
  {
    id: '5',
    title: 'Social Media Analytics',
    description: 'Comprehensive analytics platform for tracking social media performance across platforms.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
    tags: ['React', 'Python', 'FastAPI', 'Redis'],
    liveUrl: '#',
    githubUrl: '#',
    stars: 142,
  },
  {
    id: '6',
    title: 'Music Streaming App',
    description: 'Spotify-inspired music player with playlist management and audio visualization.',
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&q=80',
    tags: ['React Native', 'Node.js', 'AWS', 'GraphQL'],
    liveUrl: '#',
    githubUrl: '#',
    stars: 198,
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
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary/30 border-border/30 focus:border-primary/50 focus:ring-primary/20"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-thin">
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
            {allTags.slice(0, 5).map(tag => (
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
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Overlay on hover */}
                  <motion.div
                    initial={false}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    className="absolute inset-0 bg-primary/10 backdrop-blur-sm flex items-center justify-center gap-3"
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
