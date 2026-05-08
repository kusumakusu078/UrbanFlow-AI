import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FacilityState, AIRecommendation } from '../types';
import { generateInitialState, updateFacilityState } from '../dataSimulator';
import { getOptimizationStrategies } from '../geminiService';

interface FacilityContextType {
  state: FacilityState;
  recommendations: AIRecommendation[];
  loadingAI: boolean;
  lastUpdated: Date;
  selectedPointId: string | null;
  setSelectedPointId: (id: string | null) => void;
  runAIAnalysis: () => Promise<void>;
}

const FacilityContext = createContext<FacilityContextType | undefined>(undefined);

export function FacilityProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FacilityState>(generateInitialState());
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [selectedPointId, setSelectedPointId] = useState<string | null>('3');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => updateFacilityState(prev));
      setLastUpdated(new Date());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const runAIAnalysis = useCallback(async () => {
    setLoadingAI(true);
    try {
      const recs = await getOptimizationStrategies(state);
      setRecommendations(recs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAI(false);
    }
  }, [state]);

  // Initial AI run
  useEffect(() => {
    runAIAnalysis();
  }, []);

  return (
    <FacilityContext.Provider value={{
      state,
      recommendations,
      loadingAI,
      lastUpdated,
      selectedPointId,
      setSelectedPointId,
      runAIAnalysis
    }}>
      {children}
    </FacilityContext.Provider>
  );
}

export function useFacility() {
  const context = useContext(FacilityContext);
  if (context === undefined) {
    throw new Error('useFacility must be used within a FacilityProvider');
  }
  return context;
}
