export function KPIGrid({ items }: { items: { label: string; value: string; delta: string }[] }) {
  return (
    <div className="grid" style={{ gap:"1rem", gridTemplateColumns:"repeat(3, minmax(0,1fr))" }}>
      {items.map((k) => (
        <div key={k.label} className="card">
          <div style={{ fontSize:12, color:"#a3a3a3" }}>{k.label}</div>
          <div style={{ marginTop:4, fontSize:24, fontWeight:600 }}>{k.value}</div>
          <div style={{ fontSize:12, color:"#34d399" }}>{k.delta}</div>
        </div>
      ))}
    </div>
  );
}