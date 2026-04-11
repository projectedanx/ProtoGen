
import React, { useState, useEffect } from 'react';
import { generateEcosystem } from '../services/geminiService';
import type { Concept, Ecosystem } from '../types';
import { Spinner } from './ui/Spinner';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { EcosystemIcon } from './icons/EcosystemIcon';

interface EcosystemOrchestratorProps {
  concept: Concept;
  onComplete: (data: Ecosystem) => void;
}

export const EcosystemOrchestrator: React.FC<EcosystemOrchestratorProps> = ({ concept, onComplete }) => {
  const [ecosystem, setEcosystem] = useState<Ecosystem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEcosystem = async () => {
      try {
        setError(null);
        setLoading(true);
        const result = await generateEcosystem(concept);
        setEcosystem(result);
      } catch (err) {
        setError('Failed to generate ecosystem blueprint. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchEcosystem();
  }, [concept]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full animate-fade-in">
        <Spinner />
        <h3 className="text-xl font-semibold mt-4 text-slate-300">Orchestrating Ecosystem...</h3>
        <p className="text-slate-400">Discovering integrations and designing data flows...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-400"><p>{error}</p></div>;
  }

  if (!ecosystem) return null;

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-2">Ecosystem Orchestration</h2>
      <p className="text-slate-400 mb-8">{ecosystem.connectivityBlueprint}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ecosystem.integrations.map((integration) => (
          <Card key={integration.name}>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <EcosystemIcon className="w-6 h-6 text-indigo-400" />
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-indigo-400">{integration.category}</p>
                <h3 className="font-bold text-lg text-white">{integration.name}</h3>
                <p className="text-slate-400 text-sm mt-1">{integration.description}</p>
                <p className="text-xs text-slate-500 mt-2 font-mono">Auth: {integration.authMethod}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 pt-4 flex justify-end">
        <Button onClick={() => onComplete(ecosystem)}>
          Construct Universal Context
        </Button>
      </div>
    </div>
  );
};
