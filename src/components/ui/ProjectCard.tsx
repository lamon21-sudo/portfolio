import { Shield, Code, Database, FileText, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../../types';
import Card from './Card';
import SkillBadge from './SkillBadge';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

const categoryConfig = {
  security: {
    icon: Shield,
    label: 'Security',
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
  fullstack: {
    icon: Code,
    label: 'Full-Stack',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  data: {
    icon: Database,
    label: 'Data',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
  },
  analysis: {
    icon: FileText,
    label: 'Analysis',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
};

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const cat = project.category ? categoryConfig[project.category] : null;
  const Icon = cat?.icon;
  const [activeShot, setActiveShot] = useState(0);
  const shots = project.screenshots ?? [];

  return (
    <Card className={`h-full flex flex-col relative overflow-hidden ${
      featured ? 'border-2 border-accent-400 shadow-xl' : ''
    }`}>
      {/* Featured badge */}
      {featured && (
        <div className="absolute top-0 right-0">
          <div className="bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1">
            <Star size={10} fill="white" />
            FEATURED
          </div>
        </div>
      )}

      <div className="flex-grow">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          {Icon && (
            <div className={`p-2 rounded-lg ${cat?.bg} border ${cat?.border} flex-shrink-0 mt-0.5`}>
              <Icon size={20} className={cat?.color} />
            </div>
          )}
          <div className="flex-grow">
            <h3 className="text-xl font-heading font-semibold text-slate-900 leading-tight pr-16">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-accent-600 mt-0.5">{project.role}</p>
          </div>
        </div>

        {/* Highlight metric */}
        {project.highlight && (
          <div className={`text-xs font-medium px-3 py-2 rounded-lg mb-4 ${
            featured
              ? 'bg-accent-50 text-accent-700 border border-accent-200'
              : 'bg-slate-50 text-slate-600 border border-slate-200'
          }`}>
            {project.highlight}
          </div>
        )}

        <p className="text-slate-600 mb-4 text-sm leading-relaxed">
          {project.description}
        </p>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-900 mb-2">Key Contributions:</h4>
          <ul className="space-y-1.5">
            {project.responsibilities.map((item, index) => (
              <li key={index} className="text-sm text-slate-600 flex items-start">
                <span className="text-accent-500 mr-2 mt-0.5 flex-shrink-0">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-900 mb-2">Outcome:</h4>
          <p className={`text-sm rounded-lg p-2.5 ${
            featured
              ? 'text-accent-700 bg-accent-50 border border-accent-100 font-medium'
              : 'text-slate-600 bg-slate-50'
          }`}>{project.outcome}</p>
        </div>
      </div>

      {/* Screenshot gallery */}
      {shots.length > 0 && (
        <div className="mb-4">
          <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
            <img
              src={shots[activeShot].src}
              alt={shots[activeShot].caption}
              className="w-full object-cover max-h-56"
            />
            {shots.length > 1 && (
              <>
                <button
                  onClick={() => setActiveShot((prev) => (prev - 1 + shots.length) % shots.length)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 transition-colors"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setActiveShot((prev) => (prev + 1) % shots.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 transition-colors"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={16} />
                </button>
                <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
                  {shots.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveShot(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        i === activeShot ? 'bg-white' : 'bg-white/50'
                      }`}
                      aria-label={`Screenshot ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1.5 text-center italic">
            {shots[activeShot].caption}
          </p>
        </div>
      )}

      <div className="pt-4 border-t border-slate-100">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <SkillBadge key={tech} name={tech} variant="accent" />
          ))}
        </div>
      </div>
    </Card>
  );
}
