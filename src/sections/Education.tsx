import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";

const educationData = [
  {
    title: "B.Tech in Electronics & Communication Engineering",
    institution:
      "College of Engineering & Management, Kolaghat",
    period: "2019 - 2023",
    score: "CGPA: 8.8 / 10",
  },
  {
    title: "Higher Secondary (Class XII)",
    institution: "Belkulai C.K.A.C Vidyapith",
    period: "2018 - 2019",
    score: "71%",
  },
  {
    title: "Secondary (Class X)",
    institution: "Belkulai C.K.A.C Vidyapith",
    period: "2016 - 2017",
    score: "87%",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-24"
    >
      <Container>
        <SectionHeading
          title="Education"
          subtitle="Academic journey that laid the foundation for my engineering career."
        />

        <div className="space-y-6">
          {educationData.map((item) => (
            <div
              key={item.title}
              className="
                rounded-3xl
                border
                border-slate-200
                dark:border-slate-800
                p-6
                bg-white
                dark:bg-slate-900
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
              "
            >
              <div
                className="
                  flex
                  flex-col
                  lg:flex-row
                  lg:items-center
                  lg:justify-between
                  gap-3
                "
              >
                <div>
                  <h3
                    className="
                      text-xl
                      lg:text-2xl
                      font-bold
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-2
                      text-primary
                      font-medium
                    "
                  >
                    {item.institution}
                  </p>
                </div>

                <div
                  className="
                    px-4
                    py-2
                    rounded-full
                    bg-slate-100
                    dark:bg-slate-800
                    text-sm
                  "
                >
                  {item.period}
                </div>
              </div>

              <p
                className="
                  mt-4
                  text-slate-600
                  dark:text-slate-400
                  font-medium
                "
              >
                {item.score}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}