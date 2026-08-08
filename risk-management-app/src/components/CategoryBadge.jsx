export default function CategoryBadge({ categoria }) {
  if (!categoria) return <span className="badge badge-muted">Sin evaluar</span>;
  return (
    <span
      className="badge"
      style={{ color: categoria.color, backgroundColor: categoria.bg, borderColor: categoria.color }}
    >
      {categoria.categoria}
    </span>
  );
}
