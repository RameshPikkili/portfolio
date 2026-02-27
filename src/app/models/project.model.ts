export interface Project {
    id: number;
    title: string;
    shortDescription: string;
    description: string;
    image: string;
    category: 'web' | 'mobile' | 'api' | 'tool' | 'all';
    tags: string[];
    githubUrl?: string;
    liveUrl?: string;
    featured: boolean;
    year: number;
    highlights: string[];
}
