
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Stepper } from './components/Stepper';
import { ConceptIntake } from './components/ConceptIntake';
import { StrategySimulation } from './components/StrategySimulation';
import { EcosystemOrchestrator } from './components/EcosystemOrchestrator';
import { UniversalContext } from './components/UniversalContext';
import { MvpGenerator } from './components/MvpGenerator';
import type { Concept, Strategy, Ecosystem, UniversalContextData } from './types';
import { STEPS } from './constants';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [concept, setConcept] = useState<Concept | null>(null);
  const [strategy, setStrategy] = useState<Strategy | null>(null);
  const [ecosystem, setEcosystem] = useState<Ecosystem | null>(null);
  const [universalContext, setUniversalContext] = useState<UniversalContextData | null>(null);

  const handleConceptSubmit = useCallback((data: Concept) => {
    setConcept(data);
    setCurrentStep(1);
  }, []);

  const handleStrategyComplete = useCallback((data: Strategy) => {
    setStrategy(data);
    setCurrentStep(2);
  }, []);
  
  const handleEcosystemComplete = useCallback((data: Ecosystem) => {
    setEcosystem(data);
    setCurrentStep(3);
  }, []);
  
  const handleContextComplete = useCallback((data: UniversalContextData) => {
    setUniversalContext(data);
    setCurrentStep(4);
  }, []);

  const handleMvpComplete = useCallback(() => {
    setCurrentStep(5);
  }, []);

  const handleReset = useCallback(() => {
    setConcept(null);
    setStrategy(null);
    setEcosystem(null);
    setUniversalContext(null);
    setCurrentStep(0);
  }, []);

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return <ConceptIntake onSubmit={handleConceptSubmit} />;
      case 1:
        return concept && <StrategySimulation concept={concept} onComplete={handleStrategyComplete} />;
      case 2:
        return concept && <EcosystemOrchestrator concept={concept} onComplete={handleEcosystemComplete} />;
      case 3:
        return concept && <UniversalContext concept={concept} onComplete={handleContextComplete} />;
      case 4:
        return <MvpGenerator onComplete={handleMvpComplete} />;
      case 5:
        return (
          <div className="text-center flex flex-col items-center justify-center h-full">
            <h2 className="text-3xl font-bold text-green-400 mb-4">MVP Blueprint Complete!</h2>
            <p className="text-slate-400 mb-8 max-w-2xl">Your strategy-validated MVP is ready for development. You can now take these generated assets to your team.</p>
            <button
              onClick={handleReset}
              className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
            >
              Start a New Project
            </button>
          </div>
        );
      default:
        return <ConceptIntake onSubmit={handleConceptSubmit} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-7xl mx-auto">
        <Header />
        <main className="mt-12">
          <Stepper steps={STEPS} currentStep={currentStep} />
          <div className="mt-12 min-h-[500px] bg-slate-800/50 rounded-2xl p-6 sm:p-10 border border-slate-700 shadow-2xl shadow-slate-950/50">
            {renderCurrentStep()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
