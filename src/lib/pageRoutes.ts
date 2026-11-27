import routes from './pageRoutes.json';

export interface PageRoute {
  path: string;
  title: string;
  description: string;
  priority: number;
  changeFrequency: 'weekly' | 'monthly';
  lastModified: string;
}

export const PAGE_ROUTES = routes as PageRoute[];
