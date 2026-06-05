import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import SkillCard from "../components/cards/SkillCard";

import { skillCategories } from "../data/portfolioData";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24"
    >
      <Container>
        <SectionHeading
          title="Technical Expertise"
          subtitle="Technologies and tools I've used to build scalable, production-grade applications."
        />

        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
        >
          {skillCategories.map((category) => (
            <SkillCard
              key={category.title}
              category={category}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}