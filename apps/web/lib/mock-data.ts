export type ProjectStatus = "Planifie" | "Actif" | "Risque" | "Archive";
export type TaskStatus = "A faire" | "En cours" | "Bloque" | "Termine";
export type TaskPriority = "Basse" | "Moyenne" | "Haute" | "Critique";

export const metrics = [
  { label: "Projets actifs", value: "14", note: "+3 ce trimestre" },
  { label: "Taches en retard", value: "19", note: "7 critiques" },
  { label: "Documents versionnes", value: "286", note: "100% traces" },
  { label: "Emails envoyes", value: "1 204", note: "0 doublon detecte" }
];

export const projects = [
  {
    id: "proj-1",
    name: "Migration CRM Europe",
    status: "Actif" as ProjectStatus,
    owner: "Claire Dumont",
    members: 12,
    progress: 68,
    dueDate: "2026-04-18",
    risk: "Normal"
  },
  {
    id: "proj-2",
    name: "Portail fournisseurs",
    status: "Risque" as ProjectStatus,
    owner: "Nassim Benaissa",
    members: 8,
    progress: 41,
    dueDate: "2026-03-29",
    risk: "Echeances tendues"
  },
  {
    id: "proj-3",
    name: "Refonte support client",
    status: "Planifie" as ProjectStatus,
    owner: "Sophie Martin",
    members: 6,
    progress: 12,
    dueDate: "2026-05-20",
    risk: "Preparation"
  }
];

export const tasks = [
  {
    id: "task-1",
    title: "Valider le mapping des donnees de comptes",
    project: "Migration CRM Europe",
    status: "En cours" as TaskStatus,
    priority: "Critique" as TaskPriority,
    assignees: ["Claire", "Louis"],
    dueDate: "2026-03-15",
    comments: 6
  },
  {
    id: "task-2",
    title: "Publier la V3 du cahier d integration",
    project: "Portail fournisseurs",
    status: "Bloque" as TaskStatus,
    priority: "Haute" as TaskPriority,
    assignees: ["Nassim"],
    dueDate: "2026-03-14",
    comments: 11
  },
  {
    id: "task-3",
    title: "Creer la matrice des droits projet",
    project: "Migration CRM Europe",
    status: "A faire" as TaskStatus,
    priority: "Haute" as TaskPriority,
    assignees: ["Emma"],
    dueDate: "2026-03-18",
    comments: 2
  },
  {
    id: "task-4",
    title: "Cloturer le lot des tests d acceptation",
    project: "Refonte support client",
    status: "Termine" as TaskStatus,
    priority: "Moyenne" as TaskPriority,
    assignees: ["Sophie", "Ilyes"],
    dueDate: "2026-03-10",
    comments: 4
  }
];

export const documents = [
  {
    id: "doc-1",
    title: "Cahier_Integration.pdf",
    project: "Portail fournisseurs",
    version: "v3",
    updatedAt: "2026-03-12 14:20",
    updatedBy: "Nassim Benaissa",
    active: true
  },
  {
    id: "doc-2",
    title: "Matrice_Roles.xlsx",
    project: "Migration CRM Europe",
    version: "v5",
    updatedAt: "2026-03-13 09:10",
    updatedBy: "Claire Dumont",
    active: true
  },
  {
    id: "doc-3",
    title: "Processus_Support.docx",
    project: "Refonte support client",
    version: "v2",
    updatedAt: "2026-03-09 18:45",
    updatedBy: "Sophie Martin",
    active: false
  }
];

export const activity = [
  "Claire a reprogramme un rappel 48h avant echeance sur task-1",
  "Nassim a ajoute une note de version au document Cahier_Integration.pdf",
  "Emma a ete assignee a la matrice des droits projet",
  "Sophie a archive une ancienne specification support"
];
