import { Cloud, Wrench, Monitor, Heart, Brain, Shield, Code2 } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import SectionHeading from '../ui/SectionHeading';
import SkillBadge from '../ui/SkillBadge';

const categoryIcons = {
  ai: Brain,
  security: Shield,
  dev: Code2,
  cloud: Cloud,
  support: Wrench,
  software: Monitor,
  soft: Heart,
};

const categoryColors = {
  ai: 'bg-violet-100 text-violet-600',
  security: 'bg-red-100 text-red-600',
  dev: 'bg-cyan-100 text-cyan-600',
  cloud: 'bg-blue-100 text-blue-600',
  support: 'bg-green-100 text-green-600',
  software: 'bg-purple-100 text-purple-600',
  soft: 'bg-orange-100 text-orange-600',
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-white">
      <div className="section-container">
        <SectionHeading
          title="Technical Skills"
          subtitle="AI engineering, cybersecurity, and cloud — built hands-on"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.category];
            const colorClass = categoryColors[category.category];

            return (
              <div
                key={category.category}
                className="bg-slate-50 rounded-xl p-6 border border-slate-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-slate-900">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <SkillBadge key={skill} name={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
