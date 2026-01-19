import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'sports-data-app',
    title: 'Multi-League Sports Data App',
    role: 'Full-Stack Developer',
    technologies: ['React Native (Expo)', 'Node.js/Express', 'PostgreSQL', 'Prisma', 'Socket.io'],
    description: 'A sports application supporting live, past, and future games across multiple leagues using a structured backend data pipeline and REST APIs.',
    responsibilities: [
      'Designed backend API structure for schedules, scores, and game status updates.',
      'Modeled relational schemas for teams, games, leagues, and events using PostgreSQL and Prisma.',
      'Implemented real-time update patterns using Socket.io concepts for live data delivery.',
    ],
    outcome: 'Created a scalable backend foundation enabling multi-sport expansion and consistent frontend data access.',
  },
  {
    id: 'patreon-data-model',
    title: 'Patreon Platform Data Modeling',
    role: 'Data Modeler',
    technologies: ['ERD Modeling Tools', 'SQL Concepts'],
    description: 'A conceptual and logical data model for a Patreon-like membership platform.',
    responsibilities: [
      'Identified core entities including Creator, Member, Tier, Post, Product, Payment, and Transaction.',
      'Defined business rules, cardinalities, and relationship constraints.',
      'Produced a normalized logical ER diagram for relational database implementation.',
    ],
    outcome: 'Delivered a clean, extensible database structure suitable for production-level implementation.',
  },
  {
    id: 'case-studies',
    title: 'Operations & Product Design Case Studies',
    role: 'Analyst / Writer',
    technologies: ['Business Analysis', 'Technical Writing'],
    description: 'A portfolio of structured business case studies applying operations management and product/service design principles.',
    responsibilities: [
      'Summarized key learning objectives from operations management topics.',
      'Applied theory to realistic business design scenarios.',
      'Produced concise stakeholder-ready documentation.',
    ],
    outcome: 'Demonstrated strong ability to connect business strategy with operational and product decision-making.',
  },
  {
    id: 'event-detection',
    title: 'Event Detection & Visualization',
    role: 'Data Analytics Developer',
    technologies: ['Python', 'AWS Comprehend', 'SageMaker'],
    description: 'A natural language processing workflow that detects and visualizes events from text data.',
    responsibilities: [
      'Executed entity and event detection using AWS Comprehend.',
      'Processed and visualized outputs for analysis and reporting.',
    ],
    outcome: 'Strengthened applied NLP understanding and data interpretation skills.',
  },
];
