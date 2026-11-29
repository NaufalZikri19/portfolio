export interface Project {
    title: string;
    subtitle: string;
    category: string;
    image: string;
    overview: string;
    challenge: string;
    solution: string;
    impact: string;
    tech: string[];
    url: string;
}

export type ProjectsMap = Record<string, Project>;

export interface PortfolioPageProps {
    projects: ProjectsMap;
}

export interface CaseStudyPageProps {
    project: Project;
}
