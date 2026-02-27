import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './hero.component.html',
    styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit, OnDestroy {
    roles = ['Full-Stack Developer', 'Angular Specialist', 'UI/UX Enthusiast', 'Open Source Contributor', 'Cloud Architect'];
    currentRole = '';
    currentIndex = 0;
    charIndex = 0;
    isDeleting = false;
    private timer: any;

    techStack = [
        { name: 'Angular', icon: '🅰️', color: '#dd1b16' },
        { name: 'TypeScript', icon: '🔷', color: '#3178c6' },
        { name: 'Node.js', icon: '🟢', color: '#43853d' },
        { name: 'Python', icon: '🐍', color: '#3572A5' },
        { name: 'Docker', icon: '🐳', color: '#2496ed' },
        { name: 'AWS', icon: '☁️', color: '#ff9900' },
        { name: 'Java', icon: '☕', color: '#f89820' },
        { name: 'Spring Boot', icon: '🌱', color: '#6db33f' },
        { name: 'MySQL', icon: '🐬', color: '#00758f' }


    ];

    ngOnInit() {
        this.typeEffect();
    }

    ngOnDestroy() {
        clearTimeout(this.timer);
    }

    typeEffect() {
        const fullText = this.roles[this.currentIndex];
        if (!this.isDeleting) {
            this.currentRole = fullText.substring(0, this.charIndex + 1);
            this.charIndex++;
            if (this.charIndex === fullText.length) {
                this.isDeleting = true;
                this.timer = setTimeout(() => this.typeEffect(), 2000);
                return;
            }
        } else {
            this.currentRole = fullText.substring(0, this.charIndex - 1);
            this.charIndex--;
            if (this.charIndex === 0) {
                this.isDeleting = false;
                this.currentIndex = (this.currentIndex + 1) % this.roles.length;
            }
        }
        this.timer = setTimeout(() => this.typeEffect(), this.isDeleting ? 60 : 100);
    }

    scrollTo(id: string) {
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
}
