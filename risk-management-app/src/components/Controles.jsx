import { useState } from 'react';
import { useRisk } from '../context/RiskContext';
import { REDUCTION_SCALE } from '../constants';
import { ReductionScaleTable } from './ScaleTables';

const emptyForm = { riskCode: '', name: '', reductionProb: '', reductionImpact: '' };

export default function Controles({ goTo }) {
  const { analysisRows, controls, addControl, deleteControl } = useRisk();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const analyzedRisks = analysisRows.filter((r) => r.analyzed);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.riskCode || !form.name.trim() || form.reductionProb === '' || form.reductionImpact === '') {
      setError('Completa el riesgo, el nombre del control y ambas reducciones.');
      return;
    }
    addControl({
      id: `ctrl-${Date.now()}`,
      riskCode: form.riskCode,
      name: form.name.trim(),
      reductionProb: Number(form.reductionProb),
      reductionImpact: Number(form.reductionImpact),
    });
    setForm(emptyForm);
    setError('');
  }

  if (analyzedRisks.length === 0) {
    return (
      <div className="card">
        <h2>Controles</h2>
        <p className="muted">
          Necesitas al menos un riesgo analizado (con probabilidad e impacto) antes de poder crear un control.
        </p>
        <button className="btn btn-primary" onClick={() => goTo('analisis')} type="button">
          ← Ir a Análisis
        </button>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <section className="card">
        <h2>Crear un control</h2>
        <p className="muted">
          Elige el riesgo (por código) que quieres mitigar y define cuánto reduce este control la
          probabilidad y el impacto, usando la escala de reducción de 0 a 5.
        </p>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field field-full">
            <span>Código de riesgo</span>
            <select value={form.riskCode} onChange={(e) => setForm({ ...form, riskCode: e.target.value })}>
              <option value="">— Selecciona un riesgo —</option>
              {analyzedRisks.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.code} · {r.name} (riesgo inherente {r.riesgo})
                </option>
              ))}
            </select>
          </label>

          <label className="field field-full">
            <span>Nombre / descripción del control</span>
            <input
              type="text"
              placeholder="Ej. Implementar autenticación multifactor"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label className="field">
            <span>Reducción de probabilidad</span>
            <select
              value={form.reductionProb}
              onChange={(e) => setForm({ ...form, reductionProb: e.target.value })}
            >
              <option value="">— Selecciona —</option>
              {REDUCTION_SCALE.map((r) => (
                <option key={r.puntos} value={r.puntos}>
                  {r.puntos} · {r.interpretacion}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Reducción de impacto</span>
            <select
              value={form.reductionImpact}
              onChange={(e) => setForm({ ...form, reductionImpact: e.target.value })}
            >
              <option value="">— Selecciona —</option>
              {REDUCTION_SCALE.map((r) => (
                <option key={r.puntos} value={r.puntos}>
                  {r.puntos} · {r.interpretacion}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="error field-full">{error}</p>}

          <div className="field-full">
            <button className="btn btn-primary" type="submit">
              + Agregar control
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Escala de puntos de reducción</h2>
        <ReductionScaleTable />
      </section>

      <section className="card">
        <div className="card-header-row">
          <h2>Controles registrados ({controls.length})</h2>
          <button className="btn btn-secondary" onClick={() => goTo('residual')} type="button">
            Ver riesgo residual →
          </button>
        </div>
        {controls.length === 0 ? (
          <p className="muted">Todavía no hay controles registrados.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Código riesgo</th>
                <th>Control</th>
                <th>Red. probabilidad</th>
                <th>Red. impacto</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {controls.map((c) => (
                <tr key={c.id}>
                  <td className="mono">{c.riskCode}</td>
                  <td>{c.name}</td>
                  <td className="num">{c.reductionProb}</td>
                  <td className="num">{c.reductionImpact}</td>
                  <td>
                    <button className="btn-icon" onClick={() => deleteControl(c.id)}>
                      Eliminar
                    </button>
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
