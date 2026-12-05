// Typescript interfaces for the portfolio website

export interface Skillcard {
    icon: string;
    title: string;
    description: string;
}

export interface Certification {
    category: 'microsoft' | 'databricks' | 'openai';
    icon: string;
    title: string;
    issuer: string;
    year: string;
}

export interface Project {
    title: string;
    description: string;
    technologies: string[];
    /** Omit while the project is still being built (no Visit button is shown) */
    link?: string;
    /** Shows a "Coming Soon" sticker on the card */
    inProgress?: boolean;
    /** A file visitors can download from the card (e.g. a preview GIF) */
    download?: {
        url: string;
        fileName: string;
        label: string;
    };
}

export interface Experience {
    title: string;
    company: string;
    date: string;
    responsibilities: string[];
    id: string;
}