import { useMemo, useState } from 'react';
import { useRisk } from '../context/RiskContext';
import { PROBABILITY_SCALE, IMPACT_SCALE, getPesoProbabilidad, getPesoImpacto, calcularRiesgo, getCategoria } from '../constants';
import CategoryBadge from './CategoryBadge';
import HeatMap from './HeatMap';

export default function AnalisisRiesgos({ goTo }) {
  const { risks, analyses, analysisRows, setAnalysis } = useRisk();
  const [selectedCode, setSelectedCode] = useState('');
  const [probNivel, setProbNivel] = useState('');
  const [impactNivel, setImpactNivel] = useState('');

  const preview = useMemo(() => {
    if (!probNivel || !impactNivel) return null;
    const pesoProb = getPesoProbabilidad(probNivel);
    const pesoImpacto = getPesoImpacto(impactNivel);
    const riesgo = calcularRiesgo(pesoProb, pesoImpacto);
    return { pesoProb, pesoImpacto, riesgo, categoria: getCategoria(riesgo) };
  }, [probNivel, impactNivel]);

  function handleSelectRisk(code) {
    setSelectedCode(code);
    const existing = analyses[code];
    setProbNivel(existing?.probNivel || '');
    setImpactNivel(existing?.impactNivel || '');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!selectedCode || !probNivel || !impactNivel) return;
    setAnalysis(selectedCode, probNivel, impactNivel);
    setSelectedCode('');
    setProbNivel('');
    setImpactNivel('');
  }

  if (risks.length === 0) {
    return (
      <div className="card">
        <h2>Análisis de riesgos</h2>
        <p className="muted">
          Primero identifica al menos un riesgo en la pestaña "Identificación" para poder analizarlo.
        </p>
        <button className="btn btn-primary" onClick={() => goTo('identificacion')} type="button">
          ← Ir a Identificación
        </button>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <section className="card">
        <h2>Analizar un riesgo</h2>
        <p className="muted">
          Elige un riesgo identificado y asígnale un nivel de probabilidad y de impacto (tomados de las
          escalas). El riesgo se calcula como <strong>Probabilidad × Impacto</strong>.
        </p>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field field-full">
            <span>Riesgo</span>
            <select value={selectedCode} onChange={(e) => handleSelectRisk(e.target.value)}>
              <option value="">— Selecciona un riesgo —</option>
              {risks.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.code} · {r.name}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Probabilidad</span>
            <select value={probNivel} onChange={(e) => setProbNivel(e.target.value)}>
              <option value="">— Selecciona —</option>
              {PROBABILITY_SCALE.map((p) => (
                <option key={p.nivel} value={p.nivel}>
                  {p.nivel} (peso {p.peso})
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Impacto</span>
            <select value={impactNivel} onChange={(e) => setImpactNivel(e.target.value)}>
              <option value="">— Selecciona —</option>
              {IMPACT_SCALE.map((i) => (
                <option key={i.nivel} value={i.nivel}>
                  {i.nivel} (peso {i.peso})
                </option>
              ))}
            </select>
          </label>

          {preview && (
            <div className="field-full result-preview">
              <span>
                Riesgo = {preview.pesoProb} × {preview.pesoImpacto} = <strong>{preview.riesgo}</strong>
              </span>
              <CategoryBadge categoria={preview.categoria} />
            </div>
          )}

          <div className="field-full">
            <button className="btn btn-primary" type="submit" disabled={!selectedCode || !probNivel || !impactNivel}>
              Guardar análisis
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Mapa de calor (Probabilidad × Impacto)</h2>
        <HeatMap highlight={preview ? { probNivel, impactNivel } : null} />
      </section>

      <section className="card">
        <div className="card-header-row">
          <h2>Riesgos analizados</h2>
          <button className="btn btn-secondary" onClick={() => goTo('evaluacion')} type="button">
            Ver evaluación →
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Riesgo</th>
              <th>Probabilidad</th>
              <th>Impacto</th>
              <th>Valor</th>
              <th>Categoría</th>
            </tr>
          </thead>
          <tbody>
            {analysisRows.map((row) => (
              <tr key={row.code}>
                <td className="mono">{row.code}</td>
                <td>{row.name}</td>
                <td>{row.analyzed ? `${row.probNivel} (${row.pesoProb})` : <span className="muted">—</span>}</td>
                <td>{row.analyzed ? `${row.impactNivel} (${row.pesoImpacto})` : <span className="muted">—</span>}</td>
                <td className="num">{row.analyzed ? row.riesgo : <span className="muted">—</span>}</td>
                <td>{row.analyzed ? <CategoryBadge categoria={row.categoria} /> : <span className="muted">Sin analizar</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
