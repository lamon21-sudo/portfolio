import { projects } from '../../data/projects';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-white">
      <div className="section-container">
        <SectionHeading
          title="Projects"
          subtitle="Hands-on work demonstrating technical skills and problem-solving"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
