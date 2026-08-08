export const STEPS = [
  { id: 'identificacion', numero: 1, titulo: 'Identificación', descripcion: 'Registrar riesgos' },
  { id: 'analisis', numero: 2, titulo: 'Análisis', descripcion: 'Probabilidad e impacto' },
  { id: 'evaluacion', numero: 3, titulo: 'Evaluación', descripcion: 'Resumen y escalas' },
  { id: 'controles', numero: 4, titulo: 'Controles', descripcion: 'Mitigación' },
  { id: 'residual', numero: 5, titulo: 'Riesgo Residual', descripcion: 'Inherente vs. residual' },
  { id: 'resumen', numero: 6, titulo: 'Resumen', descripcion: 'Vista general' },
];

export default function Stepper({ activeStep, onChange }) {
  const activeIndex = STEPS.findIndex((s) => s.id === activeStep);

  return (
    <nav className="stepper" aria-label="Pasos de gestión de riesgos">
      {STEPS.map((step, idx) => {
        const status = idx === activeIndex ? 'active' : idx < activeIndex ? 'done' : 'pending';
        return (
          <button
            key={step.id}
            className={`step step-${status}`}
            onClick={() => onChange(step.id)}
            type="button"
          >
            <span className="step-circle">{status === 'done' ? '✓' : step.numero}</span>
            <span className="step-text">
              <span className="step-title">{step.titulo}</span>
              <span className="step-desc">{step.descripcion}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
