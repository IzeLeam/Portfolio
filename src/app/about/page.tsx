import Hero from "./components/hero";
import Contact from "../components/contact";
import About from "./components/about";
import Education from "./components/education";
import Experience from "./components/experience";

export default function AboutPage() {
  return (
    <div className="fade-in flex flex-col items-start gap-3 sm:gap-4 lg:flex-row">
      <div className="flex w-full flex-col gap-3 sm:gap-4 lg:w-1/2">
        <Hero />
        <About />
        <Education />
      </div>
      <div className="flex w-full flex-col gap-3 sm:gap-4 lg:w-1/2">
        <Experience />
        <Contact />
      </div>
    </div>
  );
}
