import type { Experience } from '../../types';
import { Building2, Calendar, MapPin } from 'lucide-react';

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <div className="relative pl-8 pb-8 border-l-2 border-slate-200 last:pb-0">
      {/* Timeline dot */}
      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent-500 border-4 border-white" />

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-300">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <h3 className="text-xl font-heading font-semibold text-slate-900">
            {experience.position}
          </h3>
          <span className="inline-flex items-center gap-1 text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            <Calendar size={14} />
            {experience.startDate} - {experience.endDate}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Building2 size={16} className="text-primary-500" />
            {experience.company}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={16} className="text-primary-500" />
            {experience.location}
          </span>
        </div>

        <ul className="space-y-2">
          {experience.responsibilities.map((item, index) => (
            <li key={index} className="text-slate-600 flex items-start">
              <span className="text-accent-500 mr-2 mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
