import { useState } from 'react';
import { RiskProvider, useRisk } from './context/RiskContext';
import Stepper from './components/Stepper';
import IdentificacionRiesgos from './components/IdentificacionRiesgos';
import AnalisisRiesgos from './components/AnalisisRiesgos';
import EvaluacionRiesgos from './components/EvaluacionRiesgos';
import Controles from './components/Controles';
import RiesgoResidual from './components/RiesgoResidual';
import Resumen from './components/Resumen';
import './App.css';

function AppShell() {
  const [activeStep, setActiveStep] = useState('identificacion');
  const { resetAll, loadSample } = useRisk();

  function handleReset() {
    if (window.confirm('¿Borrar todos los riesgos, análisis y controles? Esta acción no se puede deshacer.')) {
      resetAll();
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Calculadora de Gestión de Riesgos</h1>
          <p className="muted">Identificación · Análisis · Evaluación · Controles · Riesgo residual</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={loadSample} type="button">
            Cargar datos de ejemplo
          </button>
          <button className="btn btn-ghost btn-danger" onClick={handleReset} type="button">
            Borrar todo
          </button>
        </div>
      </header>

      <Stepper activeStep={activeStep} onChange={setActiveStep} />

      <main className="app-main">
        {activeStep === 'identificacion' && <IdentificacionRiesgos goTo={setActiveStep} />}
        {activeStep === 'analisis' && <AnalisisRiesgos goTo={setActiveStep} />}
        {activeStep === 'evaluacion' && <EvaluacionRiesgos goTo={setActiveStep} />}
        {activeStep === 'controles' && <Controles goTo={setActiveStep} />}
        {activeStep === 'residual' && <RiesgoResidual goTo={setActiveStep} />}
        {activeStep === 'resumen' && <Resumen goTo={setActiveStep} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <RiskProvider>
      <AppShell />
    </RiskProvider>
  );
}
