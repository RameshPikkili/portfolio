import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './projects.component.html',
    styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
    projects: Project[] = [];
    filtered: Project[] = [];
    activeFilter = 'all';
    selectedProject: Project | null = null;

    filters = [
        { key: 'all', label: 'All Projects' },
        { key: 'web', label: 'Web Apps' },
        { key: 'mobile', label: 'Mobile' },
        { key: 'api', label: 'APIs' },
        { key: 'tool', label: 'Tools & Libs' },
    ];

    constructor(private projectService: ProjectService) { }

    ngOnInit() {
        this.projects = this.projectService.getAll();
        this.filtered = this.projects;
    }

    setFilter(key: string) {
        this.activeFilter = key;
        this.filtered = this.projectService.getByCategory(key);
    }

    openModal(project: Project) {
        this.selectedProject = project;
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.selectedProject = null;
        document.body.style.overflow = '';
    }

    getCategoryColor(cat: string): string {
        const map: Record<string, string> = {
            web: '#6c63ff', mobile: '#00d4ff', api: '#43e97b', tool: '#f7971e'
        };
        return map[cat] || '#6c63ff';
    }
}
