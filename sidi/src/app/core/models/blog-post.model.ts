export interface BlogPost {
    id: string;
    title: string;
    summary: string;
    content: string;
    publishedDate: Date;
    tags: string[];
}