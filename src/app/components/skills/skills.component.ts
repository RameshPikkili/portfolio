import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './skills.component.html',
    styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
    activeTab: 'frontend' | 'backend' | 'tools' = 'frontend';

    tabs = [
        { key: 'frontend', label: 'Frontend' },
        { key: 'backend', label: 'Backend' },
        { key: 'tools', label: 'DevOps & Tools' },
    ] as const;

    skills = {
        frontend: [
            { name: 'Angular', level: 95, icon: '🅰️' },
            { name: 'TypeScript', level: 92, icon: '🔷' },
            { name: 'React', level: 85, icon: '⚛️' },
            { name: 'HTML / CSS', level: 98, icon: '🎨' },
            { name: 'RxJS', level: 88, icon: '🔄' },
            { name: 'Sass / CSS-in-JS', level: 90, icon: '💅' },
            // { name: 'Vue.js', level: 75, icon: '💚' },
            // { name: 'Three.js / WebGL', level: 65, icon: '🎲' },
        ],
        backend: [
            { name: 'Java', level: 90, icon: '☕' },
            { name: 'Spring Boot', level: 88, icon: '🌱' },
            { name: 'Spring Security', level: 85, icon: '🔐' },
            { name: 'Hibernate / JPA', level: 87, icon: '🗄️' },
            { name: 'MySQL', level: 85, icon: '🐬' },
            { name: 'Node.js / Express', level: 90, icon: '🟢' },
            // { name: 'NestJS', level: 88, icon: '🐱' },
            { name: 'Python / FastAPI', level: 82, icon: '🐍' },
            { name: 'PostgreSQL', level: 85, icon: '🐘' },
            { name: 'MongoDB', level: 80, icon: '🍃' },
            // { name: 'GraphQL', level: 78, icon: '⭕' },
            // { name: 'Redis', level: 75, icon: '🔴' },
            { name: 'REST API Design', level: 95, icon: '🌐' },
        ],
        tools: [
            { name: 'Docker / Kubernetes', level: 85, icon: '🐳' },
            // { name: 'AWS (EC2/S3/Lambda)', level: 80, icon: '☁️' },
            { name: 'Git / GitHub', level: 98, icon: '🐙' },
            { name: 'CI/CD (GitHub Actions)', level: 88, icon: '⚙️' },
            { name: 'Linux / Bash', level: 85, icon: '🐧' },
            // { name: 'Webpack / Vite', level: 80, icon: '⚡' },
            // { name: 'Firebase / Supabase', level: 78, icon: '🔥' },
            // { name: 'Jest / Cypress', level: 82, icon: '🧪' },
        ]
    };

    setTab(tab: 'frontend' | 'backend' | 'tools') {
        this.activeTab = tab;
    }

    get currentSkills() {
        return this.skills[this.activeTab];
    }
}
