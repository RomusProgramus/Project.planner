import { PageHeader } from "../../components/page-header";
import { tasks } from "../../lib/mock-data";

const columns = ["A faire", "En cours", "Bloque", "Termine"] as const;

export default function TasksPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Taches"
        description="Gestion des statuts, priorites, echeances, assignations et historique. La page montre une vue liste et un kanban simplifie."
        actions={
          <div className="flex gap-3">
            <button className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium text-slate-700">
              Filtres
            </button>
            <button className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
              Nouvelle tache
            </button>
          </div>
        }
      />

      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5">
          <div>
            <h3 className="text-xl font-semibold">Vue liste</h3>
            <p className="text-sm text-slate-600">Recherche, tri et edition rapide.</p>
          </div>
          <span className="badge">4 resultats</span>
        </div>
        <table className="table-shell">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Projet</th>
              <th>Statut</th>
              <th>Priorite</th>
              <th>Assignes</th>
              <th>Echeance</th>
              <th>Commentaires</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="font-medium">{task.title}</td>
                <td>{task.project}</td>
                <td>{task.status}</td>
                <td>{task.priority}</td>
                <td>{task.assignees.join(", ")}</td>
                <td>{task.dueDate}</td>
                <td>{task.comments}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <div className="mb-4">
          <h3 className="text-xl font-semibold">Vue kanban</h3>
          <p className="text-sm text-slate-600">Colonnes alignees sur le cycle de vie standard du MVP.</p>
        </div>
        <div className="grid gap-4 xl:grid-cols-4">
          {columns.map((column) => (
            <div key={column} className="kanban-column">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-semibold">{column}</h4>
                <span className="badge">{tasks.filter((task) => task.status === column).length}</span>
              </div>
              <div className="space-y-4">
                {tasks
                  .filter((task) => task.status === column)
                  .map((task) => (
                    <article key={task.id} className="rounded-2xl border border-black/5 bg-white p-4">
                      <p className="font-medium">{task.title}</p>
                      <p className="mt-2 text-sm text-slate-500">{task.project}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="badge">{task.priority}</span>
                        <span className="badge">{task.dueDate}</span>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
