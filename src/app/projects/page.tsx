import Contributions from "./components/contributions";
import Projects from "./components/projects";
import Contact from "../components/contact";

export default function ProjectsPage() {
  return (
    <div className="fade-in flex flex-col items-start gap-3 sm:gap-4 lg:flex-row">
      <div className="flex w-full flex-col gap-3 sm:gap-4 lg:w-3/4">
        <h1 className="sr-only">Projets de Luca Pourceau</h1>
        <Contributions />
        <Projects />
      </div>
      <div className="flex w-full flex-col gap-3 sm:gap-4 lg:w-1/4">
        <Contact />
      </div>
    </div>
  );
}
