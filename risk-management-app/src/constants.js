// ---------------------------------------------------------------------------
// Escalas y catálogos de referencia de la calculadora de gestión de riesgos.
// Estos valores son CONSTANTES en memoria (tal como en el Excel original):
// no se crean, editan ni eliminan desde la interfaz.
// ---------------------------------------------------------------------------

// Escala de Probabilidad
export const PROBABILITY_SCALE = [
  { nivel: 'Muy baja', descripcion: 'Muy poco frecuente.', frecuencia: 'Décadas', peso: 1 },
  { nivel: 'Baja', descripcion: 'Poco frecuente', frecuencia: 'Cada varios años', peso: 2 },
  { nivel: 'Media', descripcion: 'Normal', frecuencia: 'Una vez al año', peso: 3 },
  { nivel: 'Alta', descripcion: 'Frecuente', frecuencia: 'Mensualmente', peso: 4 },
  { nivel: 'Muy alta', descripcion: 'Muy Frecuente', frecuencia: 'A diario', peso: 5 },
];

// Escala de Impacto
export const IMPACT_SCALE = [
  { nivel: 'Muy bajo', descripcion: 'El impacto puede ser ignorado de manera segura.', peso: 1 },
  { nivel: 'Bajo', descripcion: 'Impacto menor, puede ser manejado por procesos rutinarios.', peso: 2 },
  { nivel: 'Medio', descripcion: 'Impacto considerable, pero puede ser manejado por procesos estándar.', peso: 3 },
  { nivel: 'Alto', descripcion: 'Evento crítico, potencialmente mayores costos y retrasos.', peso: 4 },
  { nivel: 'Muy alto', descripcion: 'Evento extremo, catastrófico impacto financiero/reputacional.', peso: 5 },
];

// Escala de puntos de reducción que puede aportar un control (0 a 5)
export const REDUCTION_SCALE = [
  { puntos: 0, interpretacion: 'El control no reduce este componente del riesgo.' },
  { puntos: 1, interpretacion: 'Reducción leve.' },
  { puntos: 2, interpretacion: 'Reducción moderada.' },
  { puntos: 3, interpretacion: 'Reducción importante.' },
  { puntos: 4, interpretacion: 'Reducción muy alta.' },
  { puntos: 5, interpretacion: 'Reducción máxima permitida por la escala.' },
];

// Categorías de riesgo (Riesgo = Peso Probabilidad x Peso Impacto, rango 1-25)
export const RISK_CATEGORIES = [
  { categoria: 'Baja', min: 0, max: 4, color: '#2e9e5b', bg: '#e6f6ec', descripcion: 'Riesgo bajo: puede aceptarse o monitorearse según el contexto.' },
  { categoria: 'Media', min: 5, max: 12, color: '#b8860b', bg: '#fdf3d8', descripcion: 'Riesgo medio: requiere controles y revisión periódica.' },
  { categoria: 'Alta', min: 13, max: 25, color: '#c0392b', bg: '#fbe4e1', descripcion: 'Riesgo alto: requiere tratamiento prioritario y seguimiento.' },
];

export function getPesoProbabilidad(nivel) {
  return PROBABILITY_SCALE.find((p) => p.nivel === nivel)?.peso ?? 0;
}

export function getPesoImpacto(nivel) {
  return IMPACT_SCALE.find((i) => i.nivel === nivel)?.peso ?? 0;
}

export function getCategoria(valor) {
  if (valor === null || valor === undefined) return null;
  return RISK_CATEGORIES.find((c) => valor >= c.min && valor <= c.max) ?? null;
}

export function calcularRiesgo(pesoProbabilidad, pesoImpacto) {
  return pesoProbabilidad * pesoImpacto;
}

export function calcularResidual(pesoProbabilidad, pesoImpacto, reduccionProb, reduccionImpacto) {
  const probResidual = Math.max(pesoProbabilidad - reduccionProb, 0);
  const impactoResidual = Math.max(pesoImpacto - reduccionImpacto, 0);
  return {
    probResidual,
    impactoResidual,
    riesgoResidual: probResidual * impactoResidual,
  };
}
