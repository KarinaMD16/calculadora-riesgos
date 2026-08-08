import { PROBABILITY_SCALE, IMPACT_SCALE, RISK_CATEGORIES, REDUCTION_SCALE } from '../constants';

export function ProbabilityScaleTable() {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Nivel</th>
          <th>Descripción</th>
          <th>Frecuencia</th>
          <th>Peso</th>
        </tr>
      </thead>
      <tbody>
        {PROBABILITY_SCALE.map((p) => (
          <tr key={p.nivel}>
            <td>{p.nivel}</td>
            <td>{p.descripcion}</td>
            <td>{p.frecuencia}</td>
            <td className="num">{p.peso}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ImpactScaleTable() {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Nivel</th>
          <th>Descripción</th>
          <th>Peso</th>
        </tr>
      </thead>
      <tbody>
        {IMPACT_SCALE.map((i) => (
          <tr key={i.nivel}>
            <td>{i.nivel}</td>
            <td>{i.descripcion}</td>
            <td className="num">{i.peso}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function CategoryScaleTable() {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Categoría</th>
          <th>Rango</th>
          <th>Interpretación</th>
        </tr>
      </thead>
      <tbody>
        {RISK_CATEGORIES.map((c) => (
          <tr key={c.categoria}>
            <td>
              <span className="badge" style={{ color: c.color, backgroundColor: c.bg, borderColor: c.color }}>
                {c.categoria}
              </span>
            </td>
            <td className="num">
              {c.min} a {c.max}
            </td>
            <td>{c.descripcion}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ReductionScaleTable() {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Puntos de reducción</th>
          <th>Interpretación</th>
        </tr>
      </thead>
      <tbody>
        {REDUCTION_SCALE.map((r) => (
          <tr key={r.puntos}>
            <td className="num">{r.puntos}</td>
            <td>{r.interpretacion}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
