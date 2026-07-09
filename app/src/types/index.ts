export interface Calculator {
  slug: string;
  name: string;
  description: string;
  category: CategorySlug;
  component?: string;
  formula?: string;
  tags?: string[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
}

export type CategorySlug =
  | 'financial'
  | 'fitness-health'
  | 'math'
  | 'other';
