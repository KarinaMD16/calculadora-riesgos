import { useState } from 'react';
import { useRisk } from '../context/RiskContext';

const emptyForm = { code: '', name: '', description: '' };

export default function IdentificacionRiesgos({ goTo }) {
  const { risks, addRisk, deleteRisk } = useRisk();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const code = form.code.trim();
    const name = form.name.trim();
    const description = form.description.trim();

    if (!code || !name) {
      setError('El código y el nombre del riesgo son obligatorios.');
      return;
    }
    if (risks.some((r) => r.code.toLowerCase() === code.toLowerCase())) {
      setError(`Ya existe un riesgo con el código "${code}".`);
      return;
    }

    addRisk({ code, name, description });
    setForm(emptyForm);
    setError('');
  }

  return (
    <div className="stack-lg">
      <section className="card">
        <h2>Identificar un nuevo riesgo</h2>
        <p className="muted">
          Cada riesgo necesita un código único, un nombre y una descripción. Luego podrás analizarlo en la
          siguiente pestaña.
        </p>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field">
            <span>Código</span>
            <input
              type="text"
              placeholder="Ej. RI001"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Nombre del riesgo</span>
            <input
              type="text"
              placeholder="Ej. Servidores sin cifrado"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="field field-full">
            <span>Descripción</span>
            <textarea
              rows={3}
              placeholder="Describe en qué consiste el riesgo y su posible causa/efecto."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>
          {error && <p className="error field-full">{error}</p>}
          <div className="field-full">
            <button className="btn btn-primary" type="submit">
              + Agregar riesgo
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card-header-row">
          <h2>Riesgos identificados ({risks.length})</h2>
          {risks.length > 0 && (
            <button className="btn btn-secondary" onClick={() => goTo('analisis')} type="button">
              Ir a Análisis →
            </button>
          )}
        </div>
        {risks.length === 0 ? (
          <p className="muted">Todavía no hay riesgos identificados.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Riesgo identificado</th>
                <th>Descripción</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {risks.map((r) => (
                <tr key={r.code}>
                  <td className="mono">{r.code}</td>
                  <td>{r.name}</td>
                  <td className="col-description">{r.description || <span className="muted">—</span>}</td>
                  <td>
                    <button className="btn-icon" title="Eliminar riesgo" onClick={() => deleteRisk(r.code)}>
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
