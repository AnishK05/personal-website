import type { CloudFocus } from '@/lib/cloudFocus';

export type SkillGroup = { title: string; skills: string[] };

const AWS_SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'TypeScript', 'JavaScript', 'Go', 'SQL', 'Swift', 'C', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      'Next.js',
      'React.js',
      'React Native',
      'FastAPI',
      'Flask',
      'Spring Boot',
      'Node.js',
      'Tailwind CSS',
      'Robot Operating System (ROS)',
    ],
  },
  {
    title: 'Data and Infra',
    skills: [
      'AWS Lambda',
      'Amazon EC2',
      'Amazon S3',
      'Amazon CloudFront',
      'Amazon CloudWatch',
      'Amazon SQS',
      'Amazon SNS',
      'Amazon Aurora',
      'API Gateways',
      'Infrastructure as code (IaC)',
      'gRPC',
      'Apache Kafka',
      'Redis',
      'PostgreSQL',
      'Docker',
      'Kubernetes',
      'Prometheus',
      'Apache Arrow',
      'Apache Parquet',
    ],
  },
  {
    title: 'Database & Cloud',
    skills: [
      'Amazon Web Services (AWS)',
      'Google Cloud Platform (GCP)',
      'Supabase',
      'Firebase',
      'Vercel',
    ],
  },
  {
    title: 'AI & ML',
    skills: [
      'Agentic AI',
      'Retrieval Augmented Generation (RAG)',
      'Tool Calling',
      'Model Context Protocol (MCP)',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'Computer Vision',
      'NumPy',
      'Pandas',
    ],
  },
  {
    title: 'Development Tools',
    skills: ['Git', 'Linux', 'CI/CD', 'Postman', 'Posthog'],
  },
];

const GCP_SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'TypeScript', 'JavaScript', 'Go', 'SQL', 'Swift', 'C', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      'Next.js',
      'React.js',
      'React Native',
      'Angular',
      'FastAPI',
      'Flask',
      'Spring Boot',
      'Node.js',
      'Tailwind CSS',
      'Robot Operating System (ROS)',
    ],
  },
  {
    title: 'Google',
    skills: [
      'Google Cloud Platform (GCP)',
      'GCP Compute Engine',
      'GCP Pub/Sub',
      'GCP Cloud Run',
      'GCP Cloud Storage',
      'Gemini API',
      'Google Calendar API',
      'Google Text-to-Speech',
      'OAuth 2.0',
    ],
  },
  {
    title: 'Data and Infra',
    skills: [
      'gRPC',
      'Apache Kafka',
      'Redis',
      'PostgreSQL',
      'Docker',
      'Kubernetes',
      'Prometheus',
      'Apache Arrow',
      'Apache Parquet',
      'API Gateways',
      'Infrastructure as code (IaC)',
    ],
  },
  {
    title: 'Database & Cloud',
    skills: ['Supabase', 'Firebase', 'Vercel', 'Amazon Web Services (AWS)'],
  },
  {
    title: 'AI & ML',
    skills: [
      'Agentic AI',
      'Retrieval Augmented Generation (RAG)',
      'Tool Calling',
      'Model Context Protocol (MCP)',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'Computer Vision',
      'NumPy',
      'Pandas',
    ],
  },
  {
    title: 'Development Tools',
    skills: ['Git', 'Linux', 'CI/CD', 'Postman', 'Posthog'],
  },
];

export function skillGroupsFor(focus: CloudFocus): SkillGroup[] {
  return focus === 'gcp' ? GCP_SKILL_GROUPS : AWS_SKILL_GROUPS;
}
