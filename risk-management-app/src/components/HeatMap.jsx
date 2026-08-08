import { PROBABILITY_SCALE, IMPACT_SCALE, getCategoria } from '../constants';

// Mapa de calor Probabilidad x Impacto, igual al de la pestaña
// "Evaluación Riesgos" del Excel original.
export default function HeatMap({ highlight }) {
  const probsDesc = [...PROBABILITY_SCALE].reverse(); // Muy alta arriba

  return (
    <div className="heatmap-wrap">
      <table className="table heatmap">
        <thead>
          <tr>
            <th className="heatmap-corner">Probabilidad \ Impacto</th>
            {IMPACT_SCALE.map((imp) => (
              <th key={imp.nivel}>
                {imp.nivel} ({imp.peso})
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {probsDesc.map((prob) => (
            <tr key={prob.nivel}>
              <th className="heatmap-row-label">
                {prob.nivel} ({prob.peso})
              </th>
              {IMPACT_SCALE.map((imp) => {
                const valor = prob.peso * imp.peso;
                const cat = getCategoria(valor);
                const isActive =
                  highlight && highlight.probNivel === prob.nivel && highlight.impactNivel === imp.nivel;
                return (
                  <td
                    key={imp.nivel}
                    className={'heatmap-cell' + (isActive ? ' heatmap-cell-active' : '')}
                    style={{ backgroundColor: cat?.bg, color: cat?.color }}
                  >
                    {valor}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
