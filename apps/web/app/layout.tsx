import "./globals.css";
import type { ReactNode } from "react";
import { AppShell } from "../components/app-shell";

export const metadata = {
  title: "Project Planner",
  description: "Pilotage projet, taches, documents et securite."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
