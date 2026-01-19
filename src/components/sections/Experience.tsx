import { experiences } from '../../data/experience';
import SectionHeading from '../ui/SectionHeading';
import ExperienceCard from '../ui/ExperienceCard';

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-slate-50">
      <div className="section-container">
        <SectionHeading
          title="Professional Experience"
          subtitle="Building a foundation through hands-on technical and customer-facing roles"
        />

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
