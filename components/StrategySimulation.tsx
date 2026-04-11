
import React, { useState, useEffect } from 'react';
import { generateStrategy } from '../services/geminiService';
import type { Concept, Strategy } from '../types';
import { Spinner } from './ui/Spinner';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface StrategySimulationProps {
  concept: Concept;
  onComplete: (data: Strategy) => void;
}

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => {
  const percentage = Math.round(progress * 100);
  return (
    <div className="w-full bg-slate-700 rounded-full h-2.5">
      <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
    </div>
  );
};

export const StrategySimulation: React.FC<StrategySimulationProps> = ({ concept, onComplete }) => {
  const [strategy, setStrategy] = useState<Strategy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStrategy = async () => {
      try {
        setError(null);
        setLoading(true);
        const result = await generateStrategy(concept);
        setStrategy(result);
      } catch (err) {
        setError('Failed to generate strategy. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchStrategy();
  }, [concept]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full animate-fade-in">
        <Spinner />
        <h3 className="text-xl font-semibold mt-4 text-slate-300">Simulating Market...</h3>
        <p className="text-slate-400">Analyzing competitors, modeling cohorts, and testing pricing...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400">
        <p>{error}</p>
      </div>
    );
  }

  if (!strategy) return null;

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-2">Strategic Blueprint & Simulation</h2>
      <p className="text-slate-400 mb-8">{strategy.executiveSummary}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <h3 className="font-bold text-lg text-white">Target Market</h3>
          <p className="text-slate-400 mt-2 text-sm font-medium">Segmentation:</p>
          <ul className="list-disc list-inside text-slate-300 text-sm mt-1">
            {strategy.targetMarket.segmentation.map(s => <li key={s}>{s}</li>)}
          </ul>
          <p className="text-slate-400 mt-2 text-sm font-medium">ICPs:</p>
          <ul className="list-disc list-inside text-slate-300 text-sm mt-1">
            {strategy.targetMarket.icps.map(icp => <li key={icp}>{icp}</li>)}
          </ul>
        </Card>
        <Card>
          <h3 className="font-bold text-lg text-white">Competitive Landscape</h3>
          {strategy.competitiveLandscape.map(c => (
            <div key={c.competitor} className="mt-2">
              <p className="text-slate-300 font-semibold text-sm">{c.competitor}</p>
              <p className="text-slate-400 text-sm">{c.differentiation}</p>
            </div>
          ))}
        </Card>
        <Card>
          <h3 className="font-bold text-lg text-white">Pricing Strategy</h3>
          <p className="text-slate-300 font-semibold mt-2 text-sm">{strategy.pricingStrategy.model}</p>
          <p className="text-slate-400 text-sm">{strategy.pricingStrategy.justification}</p>
        </Card>
        <Card className="lg:col-span-2">
           <h3 className="font-bold text-lg text-white">Key Risks & Mitigations</h3>
           <div className="space-y-2 mt-2">
            {strategy.risks.map(r => (
              <div key={r.risk}>
                <p className="text-slate-300 font-semibold text-sm">Risk: {r.risk}</p>
                <p className="text-slate-400 text-sm">Mitigation: {r.mitigation}</p>
              </div>
            ))}
           </div>
        </Card>
        <Card className="flex flex-col items-center justify-center">
            <h3 className="font-bold text-lg text-white">Probability of Success</h3>
            <div className="text-5xl font-extrabold text-green-400 my-2">
                {Math.round(strategy.successProbability * 100)}%
            </div>
            <ProgressBar progress={strategy.successProbability} />
        </Card>
      </div>

      <div className="mt-8 pt-4 flex justify-end">
        <Button onClick={() => onComplete(strategy)}>
          Orchestrate Ecosystem
        </Button>
      </div>
    </div>
  );
};
