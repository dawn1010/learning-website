export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  draft: boolean;
  content: string;
  readingTime: number;
  wordCount: number;
}

export type PostMeta = Omit<Post, 'content'>;

export interface TocItem {
  id: string;
  text: string;
  level: number;
}
