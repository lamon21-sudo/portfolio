import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Cloud & Infrastructure',
    category: 'cloud',
    skills: [
      'Microsoft Azure (DP-100 Certified)',
      'Cloud Fundamentals',
      'Virtualization Concepts',
    ],
  },
  {
    title: 'IT Support',
    category: 'support',
    skills: [
      'Hardware & Software Troubleshooting',
      'SaaS Administration (RingCentral, IntakeQ, Heidi)',
      'Ticket Management',
      'System Diagnostics',
    ],
  },
  {
    title: 'Software & Tools',
    category: 'software',
    skills: [
      'Microsoft Office 365',
      'Windows 10/11',
      'Google Workspace',
    ],
  },
  {
    title: 'Soft Skills',
    category: 'soft',
    skills: [
      'Technical Documentation',
      'End-User Training',
      'Critical Thinking',
      'Cross-Functional Communication',
      'Leadership',
    ],
  },
];
