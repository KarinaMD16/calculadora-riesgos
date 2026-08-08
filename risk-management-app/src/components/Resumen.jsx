import { useRisk } from '../context/RiskContext';
import CategoryBadge from './CategoryBadge';

function countBy(rows, key) {
  const counts = { Baja: 0, Media: 0, Alta: 0 };
  rows.forEach((r) => {
    const cat = r[key];
    if (cat) counts[cat.categoria]++;
  });
  return counts;
}

export default function Resumen({ goTo }) {
  const { risks, controls, residualRows } = useRisk();
  const analyzed = residualRows.filter((r) => r.analyzed);
  const withControls = analyzed.filter((r) => r.hasControls);

  const inherentCounts = countBy(analyzed, 'categoria');
  const residualCounts = countBy(withControls, 'categoriaResidual');

  const avgReductionPct = withControls.length
    ? Math.round(
        (withControls.reduce((sum, r) => sum + (r.riesgo - r.riesgoResidual) / (r.riesgo || 1), 0) /
          withControls.length) *
          100
      )
    : 0;

  return (
    <div className="stack-lg">
      <section className="card">
        <h2>Resumen general</h2>
        <div className="stat-row">
          <div className="stat-box">
            <span className="stat-number">{risks.length}</span>
            <span className="stat-label">Riesgos identificados</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{analyzed.length}</span>
            <span className="stat-label">Riesgos analizados</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{controls.length}</span>
            <span className="stat-label">Controles registrados</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{withControls.length}</span>
            <span className="stat-label">Riesgos con al menos 1 control</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{avgReductionPct}%</span>
            <span className="stat-label">Reducción promedio del riesgo</span>
          </div>
        </div>
      </section>

      <section className="grid-2">
        <div className="card">
          <h3>Distribución — Riesgo inherente</h3>
          <DistributionBars counts={inherentCounts} />
        </div>
        <div className="card">
          <h3>Distribución — Riesgo residual</h3>
          {withControls.length === 0 ? (
            <p className="muted">Aún no hay riesgos con controles aplicados.</p>
          ) : (
            <DistributionBars counts={residualCounts} />
          )}
        </div>
      </section>

      <section className="card">
        <div className="card-header-row">
          <h2>Todos los riesgos</h2>
        </div>
        {risks.length === 0 ? (
          <p className="muted">
            No hay riesgos todavía.{' '}
            <button className="link-btn" onClick={() => goTo('identificacion')}>
              Identificar el primero
            </button>
          </p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Riesgo</th>
                <th>Inherente</th>
                <th>Cat. inherente</th>
                <th>Controles</th>
                <th>Residual</th>
                <th>Cat. residual</th>
              </tr>
            </thead>
            <tbody>
              {residualRows
                .slice()
                .sort((a, b) => (b.riesgo || 0) - (a.riesgo || 0))
                .map((row) => (
                  <tr key={row.code}>
                    <td className="mono">{row.code}</td>
                    <td>{row.name}</td>
                    <td className="num">{row.analyzed ? row.riesgo : <span className="muted">—</span>}</td>
                    <td>{row.analyzed ? <CategoryBadge categoria={row.categoria} /> : <span className="muted">Sin analizar</span>}</td>
                    <td className="num">{row.controls?.length || 0}</td>
                    <td className="num">
                      {row.analyzed ? (row.hasControls ? row.riesgoResidual : row.riesgo) : <span className="muted">—</span>}
                    </td>
                    <td>
                      {row.analyzed ? (
                        <CategoryBadge categoria={row.hasControls ? row.categoriaResidual : row.categoria} />
                      ) : (
                        <span className="muted">—</span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

function DistributionBars({ counts }) {
  const total = counts.Baja + counts.Media + counts.Alta || 1;
  const items = [
    { key: 'Baja', color: '#2e9e5b' },
    { key: 'Media', color: '#b8860b' },
    { key: 'Alta', color: '#c0392b' },
  ];
  return (
    <div className="bars">
      {items.map((it) => (
        <div className="bar-row" key={it.key}>
          <span className="bar-label">{it.key}</span>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${(counts[it.key] / total) * 100}%`, backgroundColor: it.color }}
            />
          </div>
          <span className="bar-value">{counts[it.key]}</span>
        </div>
      ))}
    </div>
  );
}
