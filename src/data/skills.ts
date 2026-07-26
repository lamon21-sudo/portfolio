import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'AI/ML & LLMOps',
    category: 'ai',
    skills: [
      'LLM Integration & Evaluation',
      'Amazon Bedrock (Claude)',
      'Agentic AI Workflows',
      'ServiceNow AI Agent Studio / Now Assist',
      'Prompt Engineering',
      'Model Development & MLOps',
    ],
  },
  {
    title: 'Cybersecurity',
    category: 'security',
    skills: [
      'CompTIA Security+ (SY0-701)',
      'SIEM (Wazuh)',
      'Sysmon & Wireshark',
      'Kali Linux',
      'MITRE ATT&CK',
      'Threat Detection & Incident Response',
      'NIST 800-53 / RMF',
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    category: 'cloud',
    skills: [
      'AWS (Amazon Bedrock)',
      'Microsoft Azure (DP-100 Certified)',
      'Google Cloud Platform (GCP)',
      'VPC Networking & Load Balancing',
      'Virtualization Concepts',
    ],
  },
  {
    title: 'Development & Data',
    category: 'dev',
    skills: [
      'Python',
      'SQL & PostgreSQL',
      'Git / GitHub',
      'REST APIs',
      'Data Modeling (UML, ERD, DFD)',
    ],
  },
  {
    title: 'IT Support & Platforms',
    category: 'support',
    skills: [
      'ServiceNow',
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
