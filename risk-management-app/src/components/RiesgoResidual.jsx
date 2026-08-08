import { useRisk } from '../context/RiskContext';
import CategoryBadge from './CategoryBadge';

export default function RiesgoResidual({ goTo }) {
  const { residualRows } = useRisk();
  const analyzed = residualRows.filter((r) => r.analyzed);

  if (analyzed.length === 0) {
    return (
      <div className="card">
        <h2>Riesgo residual</h2>
        <p className="muted">Analiza al menos un riesgo para ver aquí su comparación inherente vs. residual.</p>
        <button className="btn btn-primary" onClick={() => goTo('analisis')} type="button">
          ← Ir a Análisis
        </button>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <section className="card">
        <h2>Riesgo inherente vs. riesgo residual</h2>
        <p className="muted">
          El riesgo residual se calcula restando al peso de probabilidad e impacto la suma de las
          reducciones de todos los controles aplicados a ese riesgo, y volviendo a multiplicar:
          <br />
          <span className="mono">Residual = max(Peso Prob. − Σ Red. Prob., 0) × max(Peso Impacto − Σ Red. Impacto, 0)</span>
        </p>
        <table className="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Riesgo</th>
              <th>Riesgo inherente</th>
              <th>Cat. inherente</th>
              <th>Controles</th>
              <th>Riesgo residual</th>
              <th>Cat. residual</th>
            </tr>
          </thead>
          <tbody>
            {analyzed
              .slice()
              .sort((a, b) => b.riesgo - a.riesgo)
              .map((row) => (
                <tr key={row.code}>
                  <td className="mono">{row.code}</td>
                  <td>{row.name}</td>
                  <td className="num">{row.riesgo}</td>
                  <td>
                    <CategoryBadge categoria={row.categoria} />
                  </td>
                  <td className="num">{row.controls?.length || 0}</td>
                  <td className="num">
                    <strong>{row.hasControls ? row.riesgoResidual : row.riesgo}</strong>
                  </td>
                  <td>
                    <CategoryBadge categoria={row.hasControls ? row.categoriaResidual : row.categoria} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </section>

      <section className="stack-lg">
        {analyzed.map((row) => (
          <div className="card" key={row.code}>
            <div className="card-header-row">
              <h3 className="risk-title">
                <span className="mono">{row.code}</span> — {row.name}
              </h3>
            </div>

            <div className="compare-grid">
              <div className="compare-col">
                <h4>Riesgo inherente</h4>
                <p className="compare-formula">
                  {row.pesoProb} (prob.) × {row.pesoImpacto} (impacto)
                </p>
                <p className="compare-value">{row.riesgo}</p>
                <CategoryBadge categoria={row.categoria} />
              </div>
              <div className="compare-arrow">→</div>
              <div className="compare-col">
                <h4>Riesgo residual</h4>
                {row.hasControls ? (
                  <>
                    <p className="compare-formula">
                      {row.probResidual} (prob.) × {row.impactoResidual} (impacto)
                    </p>
                    <p className="compare-value">{row.riesgoResidual}</p>
                    <CategoryBadge categoria={row.categoriaResidual} />
                  </>
                ) : (
                  <p className="muted">Sin controles aplicados todavía.</p>
                )}
              </div>
            </div>

            {row.hasControls && (
              <table className="table table-compact">
                <thead>
                  <tr>
                    <th>Control</th>
                    <th>Red. prob.</th>
                    <th>Red. impacto</th>
                  </tr>
                </thead>
                <tbody>
                  {row.controls.map((c) => (
                    <tr key={c.id}>
                      <td>{c.name}</td>
                      <td className="num">{c.reductionProb}</td>
                      <td className="num">{c.reductionImpact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
