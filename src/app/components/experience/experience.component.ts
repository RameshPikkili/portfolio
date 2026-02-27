import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './experience.component.html',
    styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
    activeTab: 'work' | 'education' = 'work';

    work = [
        {
            role: 'Senior Full-Stack Developer',
            company: 'TechNova Solutions',
            period: 'Jan 2023 – Present',
            location: 'Remote',
            type: 'Full-time',
            description: 'Leading a team of 6 developers to build micro-frontend architecture for a SaaS analytics platform serving 500K+ users.',
            highlights: [
                'Architected Angular micro-frontend with Module Federation, reducing load time by 40%',
                'Introduced automated testing (Jest + Cypress), lifting coverage from 20% to 85%',
                'Mentored 3 junior developers through weekly code reviews and pair programming',
                'Integrated OpenAI APIs for AI-powered dashboard insights'
            ],
            tech: ['Angular', 'Node.js', 'AWS', 'Docker', 'PostgreSQL']
        },
        {
            role: 'Full-Stack Developer',
            company: 'Pixel Forge Agency',
            period: 'Jun 2021 – Dec 2022',
            location: 'Hybrid · New York, NY',
            type: 'Full-time',
            description: 'Built custom web applications for 15+ clients across e-commerce, healthcare, and fintech verticals.',
            highlights: [
                'Delivered 12 client projects on time and within budget',
                'Built a reusable Angular component library adopted across all company projects',
                'Optimized React dashboards, improving Core Web Vitals scores by 35%',
                'Designed and implemented RESTful APIs consumed by iOS and Android apps'
            ],
            tech: ['Angular', 'React', 'Node.js', 'MongoDB', 'Firebase']
        },
        {
            role: 'Frontend Developer',
            company: 'StartupNest Inc.',
            period: 'Aug 2020 – May 2021',
            location: 'On-site · San Francisco, CA',
            type: 'Full-time',
            description: 'Joined as first frontend hire, built the customer-facing product from 0→1 during a Series A growth phase.',
            highlights: [
                'Built the entire frontend from scratch using Angular with server-side rendering',
                'Implemented real-time features using WebSockets and RxJS',
                'Improved page load speed by 60% through lazy loading and code splitting',
                'Collaborated with designers to create a pixel-perfect design system'
            ],
            tech: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'GraphQL']
        }
    ];

    education = [
        {
            degree: 'B.Sc. Computer Science',
            institution: 'University of Technology',
            period: '2016 – 2020',
            location: 'San Francisco, CA',
            gpa: '3.8 / 4.0',
            description: 'Specialized in Software Engineering and Distributed Systems.',
            highlights: [
                'Dean\'s List (all 4 years)',
                'Led university ACM chapter with 200+ members',
                'Senior thesis: "Optimizing Distributed Caching in Microservices"',
                'Hackathon winner — 3 national competitions'
            ]
        },
        {
            degree: 'AWS Certified Solutions Architect – Professional',
            institution: 'Amazon Web Services',
            period: '2022',
            location: 'Online',
            gpa: '',
            description: 'Advanced cloud architecture, security, and cost optimization on AWS.',
            highlights: ['Score: 890/1000', 'Expert-level multi-region design patterns']
        },
        {
            degree: 'Google UX Design Certificate',
            institution: 'Google / Coursera',
            period: '2021',
            location: 'Online',
            gpa: '',
            description: 'User research, wireframing, prototyping, and usability testing.',
            highlights: ['Design thinking methodology', 'Figma proficiency']
        }
    ];
}
