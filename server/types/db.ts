export interface AdminUser {
    id: number;
    username: string;
    password_hash: string;
    created_at: Date;
}

export interface Project {
    id: number;
    title: string;
    description: string | null;
    cover_image: string | null;
    tools_used: string | null;
    project_link: string | null;
    is_published: boolean;
    created_at: Date;
}

export interface PortfolioSettings {
    id: number;
    name: string;
    bio: string | null;
    contact_email: string | null;
    hero_title: string | null;
    hero_subtitle: string | null;
    exp_years: string | null;
    projects_count: string | null;
    satisfaction_rate: string | null;
    about_image: string | null;
    about_details: string | null;
}
