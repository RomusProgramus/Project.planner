import { PageHeader } from "../components/page-header";
import { activity, metrics, projects, tasks } from "../lib/mock-data";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Pilotage transverse"
        description="Vue d'ensemble des projets, des taches a risque, des documents actifs et des rappels automatiques."
        actions={
          <div className="flex gap-3">
            <button className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
              Nouveau projet
            </button>
            <button className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium text-slate-700">
              Export audit
            </button>
          </div>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="metric-card">
            <p className="text-sm text-slate-500">{metric.label}</p>
            <p className="mt-3 text-4xl font-semibold">{metric.value}</p>
            <p className="mt-2 text-sm text-slate-600">{metric.note}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="panel overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5">
            <div>
              <h3 className="text-xl font-semibold">Projets prioritaires</h3>
              <p className="text-sm text-slate-600">Progression, responsables et echeances.</p>
            </div>
            <span className="badge">3 ouverts</span>
          </div>
          <table className="table-shell">
            <thead>
              <tr>
                <th>Projet</th>
                <th>Statut</th>
                <th>Responsable</th>
                <th>Progression</th>
                <th>Echeance</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <div>
                      <p className="font-medium">{project.name}</p>
                      <p className="text-sm text-slate-500">{project.members} membres</p>
                    </div>
                  </td>
                  <td>{project.status}</td>
                  <td>{project.owner}</td>
                  <td>{project.progress}%</td>
                  <td>{project.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <h3 className="text-xl font-semibold">Mes taches critiques</h3>
            <div className="mt-4 space-y-4">
              {tasks.slice(0, 3).map((task) => (
                <div key={task.id} className="rounded-2xl border border-black/5 bg-white/70 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{task.project}</p>
                    </div>
                    <span className="badge">{task.priority}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
                    <span>Statut: {task.status}</span>
                    <span>Echeance: {task.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-6">
            <h3 className="text-xl font-semibold">Activite recente</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {activity.map((item) => (
                <li key={item} className="rounded-2xl border border-black/5 bg-white/70 p-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
