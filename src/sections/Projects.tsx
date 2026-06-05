import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import ProjectCard from "../components/cards/ProjectCard";

import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24"
    >
      <Container>
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of professional and personal projects showcasing real-time systems, enterprise applications and modern engineering practices."
        />

        <div
          className="
          grid
          lg:grid-cols-2
          gap-8
        "
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}