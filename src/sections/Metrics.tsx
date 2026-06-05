import Container from "../components/common/Container";
import MetricCard from "../components/cards/MetricCard";

import { metrics } from "../data/portfolioData";

export default function Metrics() {
  return (
    <section
      className="
      py-20
    "
    >
      <Container>
        <div
          className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-6
        "
        >
          {metrics.map((metric) => (
            <MetricCard
              key={metric.label}
              value={metric.value}
              label={metric.label}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}