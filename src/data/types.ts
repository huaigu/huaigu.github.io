export type Lang = 'en' | 'zh';

export type PillarId = 'ai' | 'privacy' | 'play';

export interface ArticleSummary {
  slug: string;
  source: string;
  title: string;
  summary: string;
  date: string;
  language: 'zh-CN' | 'en';
  category: string;
  categoryEn: string;
  minutes: number;
  tags?: string[];
}

export interface RepoItem {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  language: string | null;
  forks_count: number;
  archived: boolean;
  topics: string[];
  visibility: string;
  default_branch: string;
  has_pages: boolean;
  categories: string[];
}

export interface RepoSnapshot {
  owner: string;
  fetched_at: string;
  public_repo_count: number;
  source_repo_count: number;
  fork_repo_count: number;
  repositories: RepoItem[];
}
