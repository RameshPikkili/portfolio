import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [

    {
        id: 8,
        title: 'RevPay - Payment Management System',
        shortDescription: 'Full-stack payment and user management system built with Angular and Spring Boot.',
        description: 'RevPay is a full-stack web application developed using Angular frontend and Spring Boot backend. It includes user registration, authentication, profile management, account deletion, and secure REST APIs. Backend follows layered architecture using DTOs, JPA, Hibernate, and MySQL.',
        image: 'assets/revpay.svg',
        category: 'web',
        tags: ['Angular', 'Spring Boot', 'JPA', 'Hibernate', 'MySQL', 'REST API'],
        githubUrl: 'https://github.com/Conginzant-Java-FSE/RevPay',
        liveUrl: '',
        featured: true,
        year: 2024,
        highlights: [
            'JWT-based authentication & authorization',
            'DTO pattern with validation annotations',
            'Layered architecture (Controller, Service, Repository)',
            'CRUD operations with MySQL database',
            'REST API integration with Angular frontend'
        ]
    },

    {
        id: 5,
        title: 'DataPulse API',
        shortDescription: 'High-performance REST & GraphQL API gateway for analytics data.',
        description: 'A robust API service built with NestJS and GraphQL that aggregates data from multiple analytics sources (Google Analytics, Mixpanel, Amplitude) into a unified schema. Features rate limiting, caching, schema stitching, and an OpenAPI doc site.',
        image: 'assets/project5.svg',
        category: 'api',
        tags: ['NestJS', 'GraphQL', 'PostgreSQL', 'Redis', 'Docker'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        featured: false,
        year: 2024,
        highlights: [
            'Sub-50ms p99 response times with Redis caching',
            'Schema stitching for federated GraphQL',
            'OAuth 2.0 + API key authentication',
            'Prometheus metrics & Grafana dashboard included'
        ]
    },

    {
        id: 7,
        title: 'RevConnect - Console Based Connection Management System',
        shortDescription: 'Java console-based social connection system with follow, like, and comment features.',
        description: 'RevConnect is a core Java console-based social networking application inspired by Instagram. The system allows users to register, create profiles, connect with other users, follow/unfollow accounts, like posts, and add comments. Built using OOP principles with proper data handling using Java Collections and exception handling.',
        image: 'assets/revconnect.svg',
        category: 'web',
        tags: ['Java', 'OOP', 'Collections', 'Exception Handling'],
        githubUrl: 'https://github.com/Conginzant-Java-FSE/RameshRevConnect',
        featured: true,
        year: 2023,
        highlights: [
            'User registration and profile management',
            'Follow / Unfollow connection system',
            'Like and comment functionality on posts',
            'Used Java Collections for storing users and posts',
            'Menu-driven console interface with validation',
            'Implemented Encapsulation, Inheritance, and Polymorphism'
        ]
    }
];
