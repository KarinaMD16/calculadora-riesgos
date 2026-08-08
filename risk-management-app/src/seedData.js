// Datos de ejemplo tomados del Excel original (Risk_Management_Calculator.xlsx)
// para que la aplicación no arranque vacía. Se pueden borrar libremente
// desde la pestaña "Identificación de Riesgos".

export const seedRisks = [
  {
    code: 'RI001',
    name: 'Servidores sin cifrado',
    description:
      'Los servidores de producción no están cifrados, lo cual presenta un riesgo de ataques de hombre en el medio y compromete la confidencialidad de la información.',
  },
  {
    code: 'CYB-NET-001',
    name: 'Saturación del perímetro por ataque DDoS',
    description:
      'Una botnet genera tráfico masivo contra el gateway, el balanceador o el firewall de aplicaciones, dejando indisponibles el portal y las API públicas.',
  },
  {
    code: 'CYB-APP-001',
    name: 'Inyección SQL en una API expuesta',
    description:
      'Una entrada no validada permite alterar una consulta y consultar o modificar información sensible almacenada por la aplicación.',
  },
  {
    code: 'CYB-IAM-001',
    name: 'Compromiso de una cuenta privilegiada sin MFA',
    description:
      'El robo de una contraseña administrativa permite modificar configuraciones, crear accesos persistentes y extraer información de varios sistemas.',
  },
];

export const seedAnalyses = {
  'RI001': { probNivel: 'Baja', impactNivel: 'Alto' },
  'CYB-NET-001': { probNivel: 'Alta', impactNivel: 'Muy alto' },
  'CYB-APP-001': { probNivel: 'Media', impactNivel: 'Muy alto' },
  'CYB-IAM-001': { probNivel: 'Muy alta', impactNivel: 'Muy alto' },
};

export const seedControls = [
  {
    id: 'ctrl-seed-1',
    riskCode: 'RI001',
    name: 'Implementar cifrado en tránsito y en reposo',
    reductionProb: 0,
    reductionImpact: 3,
  },
  {
    id: 'ctrl-seed-2',
    riskCode: 'CYB-NET-001',
    name: 'Protección DDoS administrada, limitación de solicitudes, autoscaling y monitoreo del tráfico.',
    reductionProb: 1,
    reductionImpact: 2,
  },
  {
    id: 'ctrl-seed-3',
    riskCode: 'CYB-APP-001',
    name: 'Consultas parametrizadas, validación de entradas, SAST/DAST y reglas en el WAF.',
    reductionProb: 2,
    reductionImpact: 1,
  },
  {
    id: 'ctrl-seed-4',
    riskCode: 'CYB-IAM-001',
    name: 'MFA resistente al phishing, acceso privilegiado justo a tiempo (PAM) y alertas de comportamiento anómalo.',
    reductionProb: 3,
    reductionImpact: 2,
  },
];
