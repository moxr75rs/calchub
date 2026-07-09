import type { Category } from '@/types';

export const categories: Category[] = [
  {
    slug: 'financial',
    name: 'Financial Calculators',
    description: 'Mortgage, loan, investment, tax, and retirement planning tools to help you make smart financial decisions.',
    icon: 'DollarSign',
  },
  {
    slug: 'fitness-health',
    name: 'Fitness & Health Calculators',
    description: 'BMI, calorie, body fat, pregnancy, and wellness calculators for a healthier lifestyle.',
    icon: 'Heart',
  },
  {
    slug: 'math',
    name: 'Math Calculators',
    description: 'Scientific, fraction, percentage, geometry, and statistics calculators for students and professionals.',
    icon: 'Sigma',
  },
  {
    slug: 'other',
    name: 'Other Calculators',
    description: 'Age, date, time, GPA, construction, and utility calculators for everyday needs.',
    icon: 'Calculator',
  },
];
