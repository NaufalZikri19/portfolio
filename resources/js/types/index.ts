export interface Project {
    title: string;
    subtitle: string;
    category: string;
    image: string;
    imageWidth?: number;
    imageHeight?: number;
    overview: string;
    challenge: string;
    solution: string;
    impact: string;
    tech: string[];
    url: string;
    architectureHighlights?: {
        label: string;
        detail: string;
    }[];
}

export type ProjectsMap = Record<string, Project>;

export interface PortfolioPageProps {
    projects: ProjectsMap;
    cvUrl?: string | null;
}

export interface CaseStudySibling {
    slug: string;
    title: string;
    category: string;
}

export interface CaseStudyPageProps {
    project: Project | null;
    nextProject?: CaseStudySibling | null;
}
