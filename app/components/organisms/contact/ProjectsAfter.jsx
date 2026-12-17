import ProjectTile from "../../molecules/ProjectTile";
import { getProyectos } from "../../../data/proyectos";

// The projects shown once the brief has been sent.
export default function ProjectsAfter({ lang, title }) {
  return (
      <section aria-labelledby="mientras" className="animate-page-enter mt-10 flex flex-col gap-6">
        <h2 id="mientras" className="titulo text-2xl">{title}</h2>
        <ul className="flex list-none flex-col gap-6">
          {getProyectos(lang).map((p) => (
            <li key={p.slug}>
              <ProjectTile {...p} />
            </li>
          ))}
        </ul>
      </section>
  );
}
