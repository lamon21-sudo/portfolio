import { projects } from '../../data/projects';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';

export default function Projects() {
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding bg-white">
      <div className="section-container">
        <SectionHeading
          title="Projects"
          subtitle="Hands-on work demonstrating technical skills and real-world problem solving"
        />

        {/* Featured project — full width */}
        {featuredProject && (
          <div className="mb-8">
            <ProjectCard project={featuredProject} featured={true} />
          </div>
        )}

        {/* Remaining projects — 2-col grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
