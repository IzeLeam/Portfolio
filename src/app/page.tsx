import Hero from "./components/home/hero";
import Career from "./components/home/career";
import Skills from "./components/home/skills";
import Expertise from "./components/home/expertise";
import Contact from "./components/contact";

export default function Home() {
  return (
    <div className="fade-in flex flex-col items-start gap-3 sm:gap-4 lg:flex-row">
      <div className="flex w-full flex-col gap-3 sm:gap-4 lg:w-2/3">
        <Hero />
        <Career />
      </div>
      <div className="flex w-full flex-col gap-3 sm:gap-4 lg:w-1/3">
        <Skills />
        <Expertise />
        <Contact />
      </div>
    </div>
  );
}
