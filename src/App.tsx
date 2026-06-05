import Navbar from "./components/common/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Philosophy from "./sections/Philosophy";
import Contact from "./sections/Contact";
import Footer from "./components/common/Footer";

function App() {
  return (
    <div
      className="
      min-h-screen
      bg-white
      text-slate-900
      dark:bg-slate-950
      dark:text-white
      transition-colors
      duration-300
    "
    >
      <Navbar />
      <Hero />
      {/* <Metrics /> */}
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Philosophy />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;