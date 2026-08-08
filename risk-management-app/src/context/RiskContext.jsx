import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import {
  getPesoProbabilidad,
  getPesoImpacto,
  getCategoria,
  calcularRiesgo,
  calcularResidual,
} from '../constants';
import { seedRisks, seedAnalyses, seedControls } from '../seedData';

const STORAGE_KEY = 'risk-management-calculator-state-v1';

const initialState = {
  risks: seedRisks,
  analyses: seedAnalyses,
  controls: seedControls,
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('No se pudo leer el estado guardado, se usa el estado por defecto.', e);
  }
  return initialState;
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_RISK': {
      return { ...state, risks: [...state.risks, action.payload] };
    }
    case 'DELETE_RISK': {
      const code = action.payload;
      const { [code]: _removed, ...restAnalyses } = state.analyses;
      return {
        ...state,
        risks: state.risks.filter((r) => r.code !== code),
        analyses: restAnalyses,
        controls: state.controls.filter((c) => c.riskCode !== code),
      };
    }
    case 'SET_ANALYSIS': {
      const { code, probNivel, impactNivel } = action.payload;
      return {
        ...state,
        analyses: { ...state.analyses, [code]: { probNivel, impactNivel } },
      };
    }
    case 'ADD_CONTROL': {
      return { ...state, controls: [...state.controls, action.payload] };
    }
    case 'DELETE_CONTROL': {
      const id = action.payload;
      return { ...state, controls: state.controls.filter((c) => c.id !== id) };
    }
    case 'RESET_ALL': {
      return { risks: [], analyses: {}, controls: [] };
    }
    case 'LOAD_SAMPLE': {
      return { risks: seedRisks, analyses: seedAnalyses, controls: seedControls };
    }
    default:
      return state;
  }
}

const RiskContext = createContext(null);

export function RiskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // ---- Datos derivados (cálculos) ----
  const derived = useMemo(() => {
    const analysisRows = state.risks.map((risk) => {
      const analysis = state.analyses[risk.code];
      if (!analysis) {
        return { ...risk, analyzed: false };
      }
      const pesoProb = getPesoProbabilidad(analysis.probNivel);
      const pesoImpacto = getPesoImpacto(analysis.impactNivel);
      const riesgo = calcularRiesgo(pesoProb, pesoImpacto);
      const categoria = getCategoria(riesgo);
      return {
        ...risk,
        analyzed: true,
        probNivel: analysis.probNivel,
        impactNivel: analysis.impactNivel,
        pesoProb,
        pesoImpacto,
        riesgo,
        categoria,
      };
    });

    const controlsByRisk = state.controls.reduce((acc, control) => {
      acc[control.riskCode] = acc[control.riskCode] || [];
      acc[control.riskCode].push(control);
      return acc;
    }, {});

    const residualRows = analysisRows.map((row) => {
      if (!row.analyzed) return { ...row, hasControls: false };
      const riskControls = controlsByRisk[row.code] || [];
      const sumReducProb = riskControls.reduce((s, c) => s + Number(c.reductionProb || 0), 0);
      const sumReducImpacto = riskControls.reduce((s, c) => s + Number(c.reductionImpact || 0), 0);
      const { probResidual, impactoResidual, riesgoResidual } = calcularResidual(
        row.pesoProb,
        row.pesoImpacto,
        sumReducProb,
        sumReducImpacto
      );
      const categoriaResidual = getCategoria(riesgoResidual);
      return {
        ...row,
        hasControls: riskControls.length > 0,
        controls: riskControls,
        sumReducProb,
        sumReducImpacto,
        probResidual,
        impactoResidual,
        riesgoResidual,
        categoriaResidual,
      };
    });

    return { analysisRows, residualRows, controlsByRisk };
  }, [state]);

  const value = {
    risks: state.risks,
    analyses: state.analyses,
    controls: state.controls,
    ...derived,
    addRisk: (risk) => dispatch({ type: 'ADD_RISK', payload: risk }),
    deleteRisk: (code) => dispatch({ type: 'DELETE_RISK', payload: code }),
    setAnalysis: (code, probNivel, impactNivel) =>
      dispatch({ type: 'SET_ANALYSIS', payload: { code, probNivel, impactNivel } }),
    addControl: (control) => dispatch({ type: 'ADD_CONTROL', payload: control }),
    deleteControl: (id) => dispatch({ type: 'DELETE_CONTROL', payload: id }),
    resetAll: () => dispatch({ type: 'RESET_ALL' }),
    loadSample: () => dispatch({ type: 'LOAD_SAMPLE' }),
  };

  return <RiskContext.Provider value={value}>{children}</RiskContext.Provider>;
}

export function useRisk() {
  const ctx = useContext(RiskContext);
  if (!ctx) throw new Error('useRisk debe usarse dentro de un <RiskProvider>');
  return ctx;
}
