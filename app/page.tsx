import Link from "next/link";
import "./globals.css";
import { KPIGrid } from "@/components/KPIGrid";
import { MiniChart } from "@/components/MiniChart";

export default function Page() {
  const kpis = [
    { label: "Revenu", value: "€24,3k", delta: "+12%" },
    { label: "Utilisateurs", value: "8 412", delta: "+5%" },
    { label: "Taux conv.", value: "3,4%", delta: "+0,6pt" },
  ];
  const series = [12,14,11,15,17,16,18,19,17,20,22,24];

  return (
    <main className="container" style={{ padding:"2rem 0", display:"grid", gap:"1rem" }}>
      <header style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <h1 className="h1">PulseMetrics — Démo</h1>
        <Link href="/" className="btn" aria-label="Accueil">Accueil</Link>
      </header>
      <KPIGrid items={kpis} />
      <MiniChart title="Revenu (12 mois)" description="Évolution du revenu sur 12 mois" data={series} height={220} />
    </main>
  );
}