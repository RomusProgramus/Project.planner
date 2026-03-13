import { PageHeader } from "../../components/page-header";
import { documents } from "../../lib/mock-data";

export default function DocumentsPage() {
  return (
    <div>
      <PageHeader
        title="Documents"
        description="Depot, versionning, traceabilite et consultation securisee des fichiers par projet."
        actions={
          <button className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
            Importer un fichier
          </button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[0.28fr_0.72fr]">
        <aside className="panel p-5">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Arborescence</p>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <div className="rounded-2xl border border-black/5 bg-white/75 p-3">Tous les projets</div>
            <div className="rounded-2xl border border-black/5 bg-white/75 p-3">Contrats</div>
            <div className="rounded-2xl border border-black/5 bg-white/75 p-3">Specifications</div>
            <div className="rounded-2xl border border-black/5 bg-white/75 p-3">Recettes</div>
          </div>
        </aside>

        <section className="panel overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5">
            <div>
              <h3 className="text-xl font-semibold">Versions actives</h3>
              <p className="text-sm text-slate-600">
                La version active est identifiee et chaque modification est tracee.
              </p>
            </div>
            <span className="badge">3 documents</span>
          </div>
          <table className="table-shell">
            <thead>
              <tr>
                <th>Document</th>
                <th>Projet</th>
                <th>Version</th>
                <th>Mis a jour</th>
                <th>Auteur</th>
                <th>Actif</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((document) => (
                <tr key={document.id}>
                  <td className="font-medium">{document.title}</td>
                  <td>{document.project}</td>
                  <td>{document.version}</td>
                  <td>{document.updatedAt}</td>
                  <td>{document.updatedBy}</td>
                  <td>{document.active ? "Oui" : "Non"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
