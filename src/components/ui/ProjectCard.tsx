import type { Project } from '../../types';
import Card from './Card';
import SkillBadge from './SkillBadge';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="h-full flex flex-col">
      <div className="flex-grow">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-heading font-semibold text-slate-900">
            {project.title}
          </h3>
        </div>

        <p className="text-sm font-medium text-accent-600 mb-3">
          {project.role}
        </p>

        <p className="text-slate-600 mb-4">
          {project.description}
        </p>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-900 mb-2">Key Contributions:</h4>
          <ul className="space-y-1">
            {project.responsibilities.map((item, index) => (
              <li key={index} className="text-sm text-slate-600 flex items-start">
                <span className="text-accent-500 mr-2 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-900 mb-2">Outcome:</h4>
          <p className="text-sm text-slate-600">{project.outcome}</p>
        </div>
      </div>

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
