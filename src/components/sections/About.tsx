import { Target, BookOpen, Users } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export default function About() {
  const highlights = [
    {
      icon: Target,
      title: 'Career Focus',
      description: 'Seeking entry-level IT Analyst, Help Desk Support, or IT Support Technician roles where I can apply my technical skills and grow professionally.',
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description: 'Committed to expanding my knowledge through certifications and hands-on experience with modern enterprise technologies.',
    },
    {
      icon: Users,
      title: 'Customer-First Mindset',
      description: 'Strong communicator dedicated to understanding user needs and delivering effective technical solutions.',
    },
  ];

  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="Driven by technology, focused on solutions"
        />

        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg text-slate-600 leading-relaxed">
            As a Business Information Systems student at Bowie State University, I combine academic knowledge
            with practical experience in IT support and digital operations. My certifications in Microsoft Azure
            and CompTIA Tech+ demonstrate my commitment to building a strong foundation in enterprise technology.
            I thrive in fast-paced environments and am passionate about troubleshooting technical challenges
            and helping users succeed with technology.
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
