import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { education } from '../../data/education';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import SkillBadge from '../ui/SkillBadge';

export default function Education() {
  return (
    <section id="education" className="section-padding bg-white">
      <div className="section-container">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation in business and technology"
        />

        <div className="max-w-2xl mx-auto">
          <Card hover={false} className="relative overflow-hidden">
            {/* Accent stripe */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500" />

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-primary-600" />
              </div>

              <div className="flex-grow">
                <h3 className="text-xl font-heading font-semibold text-slate-900 mb-1">
                  {education.institution}
                </h3>

                <p className="text-lg text-slate-700 mb-2">
                  {education.degree} in {education.field}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-4">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={16} className="text-primary-500" />
                    {education.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={16} className="text-primary-500" />
                    Expected: {education.graduationDate}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <span className="text-sm font-medium text-slate-700">GPA:</span>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {education.gpa}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={18} className="text-primary-500" />
                    <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">
                      Relevant Coursework
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {education.coursework.map((course) => (
                      <SkillBadge key={course} name={course} variant="accent" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
