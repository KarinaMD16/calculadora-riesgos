import { useRisk } from '../context/RiskContext';
import CategoryBadge from './CategoryBadge';
import HeatMap from './HeatMap';
import { ProbabilityScaleTable, ImpactScaleTable, CategoryScaleTable } from './ScaleTables';

export default function EvaluacionRiesgos({ goTo }) {
  const { analysisRows } = useRisk();
  const analyzed = analysisRows.filter((r) => r.analyzed);
  const counts = { Baja: 0, Media: 0, Alta: 0 };
  analyzed.forEach((r) => {
    if (r.categoria) counts[r.categoria.categoria]++;
  });

  return (
    <div className="stack-lg">
      <section className="card">
        <div className="card-header-row">
          <h2>Resumen de la evaluación de riesgos</h2>
          <button className="btn btn-secondary" onClick={() => goTo('controles')} type="button">
            Ir a Controles →
          </button>
        </div>
        {analyzed.length === 0 ? (
          <p className="muted">Aún no hay riesgos analizados. Ve a la pestaña "Análisis" para asignarles probabilidad e impacto.</p>
        ) : (
          <>
            <div className="stat-row">
              <div className="stat-box">
                <span className="stat-number">{analyzed.length}</span>
                <span className="stat-label">Riesgos evaluados</span>
              </div>
              <div className="stat-box" style={{ borderColor: '#2e9e5b' }}>
                <span className="stat-number" style={{ color: '#2e9e5b' }}>{counts.Baja}</span>
                <span className="stat-label">Categoría Baja</span>
              </div>
              <div className="stat-box" style={{ borderColor: '#b8860b' }}>
                <span className="stat-number" style={{ color: '#b8860b' }}>{counts.Media}</span>
                <span className="stat-label">Categoría Media</span>
              </div>
              <div className="stat-box" style={{ borderColor: '#c0392b' }}>
                <span className="stat-number" style={{ color: '#c0392b' }}>{counts.Alta}</span>
                <span className="stat-label">Categoría Alta</span>
              </div>
            </div>

            <table className="table">
              <thead>
                <tr>
                  <th>Código riesgo</th>
                  <th>Riesgo</th>
                  <th>Valor (Riesgo)</th>
                  <th>Categoría</th>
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
                    </tr>
                  ))}
              </tbody>
            </table>
          </>
        )}
      </section>

      <section className="card">
        <h2>Mapa de calor</h2>
        <p className="muted">Valoración de riesgos (Probabilidad × Impacto).</p>
        <HeatMap />
      </section>

      <section className="card">
        <h2>Categorías de riesgo</h2>
        <CategoryScaleTable />
      </section>

      <section className="grid-2">
        <div className="card">
          <h2>Escala de Probabilidad</h2>
          <ProbabilityScaleTable />
        </div>
        <div className="card">
          <h2>Escala de Impacto</h2>
          <ImpactScaleTable />
        </div>
      </section>
    </div>
  );
}
