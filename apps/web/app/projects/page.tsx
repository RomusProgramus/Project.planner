import { PageHeader } from "../../components/page-header";
import { projects } from "../../lib/mock-data";

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        title="Projets"
        description="Liste des projets multi-equipes avec progression, pilotage et signalement des risques."
        actions={
          <button className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
            Creer un projet
          </button>
        }
      />

      <div className="mb-6 grid gap-3 md:grid-cols-4">
        {["Tous statuts", "Responsable", "Membre", "Echeance"].map((filter) => (
          <div
            key={filter}
            className="rounded-2xl border border-black/10 bg-white/75 px-4 py-3 text-sm text-slate-600"
          >
            {filter}
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        {projects.map((project) => (
          <article key={project.id} className="panel p-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <span className="badge">{project.status}</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Responsable: {project.owner}. {project.members} membres actifs. Risque: {project.risk}.
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-teal-700"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
              <span>Progression {project.progress}%</span>
              <span>{project.dueDate}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
