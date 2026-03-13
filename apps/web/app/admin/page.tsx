import { PageHeader } from "../../components/page-header";

const users = [
  { name: "Claire Dumont", role: "Chef de projet", status: "Actif", lastLogin: "2026-03-13 08:44" },
  { name: "Nassim Benaissa", role: "Contributeur", status: "Actif", lastLogin: "2026-03-13 09:12" },
  { name: "Emma Laurent", role: "Lecteur", status: "Suspendu", lastLogin: "2026-03-10 11:05" }
];

const rules = ["48h avant echeance", "Jour J a 08:00", "Quotidien si en retard"];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Administration"
        description="SSO, utilisateurs, securite, regles de rappels et audit. Les permissions restent scopees organisation et projet."
      />

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="panel p-6">
          <h3 className="text-xl font-semibold">Securite</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl border border-black/5 bg-white/75 p-4">OIDC: actif via Keycloak</div>
            <div className="rounded-2xl border border-black/5 bg-white/75 p-4">MFA: requis pour les admins</div>
            <div className="rounded-2xl border border-black/5 bg-white/75 p-4">Audit logs: retention 365 jours</div>
          </div>
        </div>

        <div className="panel p-6">
          <h3 className="text-xl font-semibold">Rappels</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            {rules.map((rule) => (
              <div key={rule} className="rounded-2xl border border-black/5 bg-white/75 p-4">
                {rule}
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-6">
          <h3 className="text-xl font-semibold">Audit recent</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl border border-black/5 bg-white/75 p-4">
              Export des logs de connexions lance a 09:05
            </div>
            <div className="rounded-2xl border border-black/5 bg-white/75 p-4">
              Nouveau role projet attribue a 08:52
            </div>
            <div className="rounded-2xl border border-black/5 bg-white/75 p-4">
              Rappel en erreur replanifie a 08:40
            </div>
          </div>
        </div>
      </section>

      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5">
          <div>
            <h3 className="text-xl font-semibold">Utilisateurs</h3>
            <p className="text-sm text-slate-600">Activation, desactivation, roles et dernier acces.</p>
          </div>
          <button className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
            Inviter un utilisateur
          </button>
        </div>
        <table className="table-shell">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Role</th>
              <th>Statut</th>
              <th>Derniere connexion</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.name}>
                <td className="font-medium">{user.name}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
                <td>{user.lastLogin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
