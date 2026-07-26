import { Shield, Brain, Cloud } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export default function About() {
  const highlights = [
    {
      icon: Brain,
      title: 'AI Engineering',
      description: 'Building, evaluating, and integrating AI/LLM-based solutions with hands-on experience in agentic workflows, multi-agent pipelines, and MLOps practices at BAE Systems.',
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Threat detection and network analysis through self-built SIEM and pentesting labs mapped to MITRE ATT&CK, grounded in NIST 800-53 and RMF — validated by CompTIA Security+ and SecAI+.',
    },
    {
      icon: Cloud,
      title: 'Multi-Cloud Practitioner',
      description: 'Applying cloud and MLOps practices across AWS (Amazon Bedrock), Microsoft Azure (DP-100 Certified), and Google Cloud Platform to build and deploy AI engineering prototypes.',
    },
  ];

  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="At the intersection of cybersecurity and AI engineering"
        />

        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg text-slate-600 leading-relaxed">
            I'm a Business Information Systems senior at Bowie State University focused on building AI systems
            and securing them. Currently an AI Engineer Intern at BAE Systems' LEAP Program, I design
            multi-agent automation pipelines, integrate and evaluate LLM APIs, and apply MLOps practices
            in a defense technology environment. My self-built SIEM and pentesting labs — mapped to MITRE
            ATT&CK — complement four active certifications spanning AI security, cloud, and threat detection.
            I'm seeking roles in AI security, AI engineering, or applied machine learning.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-14 h-14 bg-accent-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-accent-600" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
