import React, { useState } from 'react';
import { FolderOpen, ExternalLink, Github, Search, Filter } from 'lucide-react';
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
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates, drag-and-drop, and team features.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&q=80',
    tags: ['TypeScript', 'React', 'Firebase', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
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
  },
  {
    id: '4',
    title: 'Portfolio Dashboard',
    description: 'Investment tracking dashboard with real-time stock data and portfolio analytics.',
    image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=400&q=80',
    tags: ['Vue.js', 'D3.js', 'Express', 'WebSocket'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: '5',
    title: 'Social Media Analytics',
    description: 'Comprehensive analytics platform for tracking social media performance across platforms.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
    tags: ['React', 'Python', 'FastAPI', 'Redis'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: '6',
    title: 'Music Streaming App',
    description: 'Spotify-inspired music player with playlist management and audio visualization.',
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&q=80',
    tags: ['React Native', 'Node.js', 'AWS', 'GraphQL'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

const allTags = [...new Set(projects.flatMap(p => p.tags))];

export const ProjectsWindow: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || project.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <Window id="projects" title="Projects" icon={<FolderOpen className="w-4 h-4" />} minWidth={600} minHeight={400}>
      <div className="space-y-4">
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-secondary/50 border-border/50"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <button
              onClick={() => setSelectedTag(null)}
              className={cn(
                'px-3 py-1 rounded-full text-xs transition-colors whitespace-nowrap',
                !selectedTag ? 'bg-primary text-primary-foreground' : 'bg-secondary/50 hover:bg-secondary'
              )}
            >
              All
            </button>
            {allTags.slice(0, 5).map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={cn(
                  'px-3 py-1 rounded-full text-xs transition-colors whitespace-nowrap',
                  selectedTag === tag ? 'bg-primary text-primary-foreground' : 'bg-secondary/50 hover:bg-secondary'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={cn(
                'group relative rounded-xl overflow-hidden bg-secondary/30 border border-border/30 hover:border-primary/30 transition-all duration-300',
                project.featured && 'ring-1 ring-primary/20'
              )}
            >
              {/* Image */}
              <div className="relative h-32 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                {project.featured && (
                  <Badge className="absolute top-2 right-2 bg-primary/90">Featured</Badge>
                )}
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-secondary/50 text-[10px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-0.5 text-[10px] text-muted-foreground">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-2 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="w-3 h-3" />
                      Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No projects found matching your criteria.
          </div>
        )}
      </div>
    </Window>
  );
};
