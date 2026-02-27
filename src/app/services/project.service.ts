import { Injectable } from '@angular/core';
import { PROJECTS } from '../data/projects.data';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
    getAll(): Project[] {
        return PROJECTS;
    }
    getFeatured(): Project[] {
        return PROJECTS.filter(p => p.featured);
    }
    getByCategory(cat: string): Project[] {
        if (cat === 'all') return PROJECTS;
        return PROJECTS.filter(p => p.category === cat);
    }
    getById(id: number): Project | undefined {
        return PROJECTS.find(p => p.id === id);
    }
}
