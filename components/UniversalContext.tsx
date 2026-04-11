
import React, { useState, useEffect } from 'react';
import { generateUniversalContext } from '../services/geminiService';
import type { Concept, UniversalContextData } from '../types';
import { Spinner } from './ui/Spinner';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface UniversalContextProps {
  concept: Concept;
  onComplete: (data: UniversalContextData) => void;
}

export const UniversalContext: React.FC<UniversalContextProps> = ({ concept, onComplete }) => {
  const [context, setContext] = useState<UniversalContextData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContext = async () => {
      try {
        setError(null);
        setLoading(true);
        const result = await generateUniversalContext(concept);
        setContext(result);
      } catch (err) {
        setError('Failed to generate universal context. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchContext();
  }, [concept]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full animate-fade-in">
        <Spinner />
        <h3 className="text-xl font-semibold mt-4 text-slate-300">Constructing Universal Context...</h3>
        <p className="text-slate-400">Defining user stories, data models, and requirements...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-400"><p>{error}</p></div>;
  }

  if (!context) return null;

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-2">Universal Context</h2>
      <p className="text-slate-400 mb-8">This is the machine-readable product spec that unifies user stories, data models, and requirements.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Core User Stories</h3>
          <div className="space-y-4">
            {context.userStories.map((story, index) => (
              <Card key={index}>
                <p className="text-slate-300">
                  <span className="font-semibold text-indigo-400">{story.persona}</span>, I want to <span className="font-semibold text-white">{story.story}</span>
                </p>
                <ul className="list-disc list-inside text-sm text-slate-400 mt-2 pl-2">
                    {story.acceptanceCriteria.map((ac, i) => <li key={i}>{ac}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Preliminary Data Model</h3>
          <div className="space-y-4">
            {context.dataModel.map((entity) => (
              <Card key={entity.name}>
                <h4 className="font-bold text-lg text-white font-mono">{entity.name}</h4>
                <ul className="mt-2 space-y-1">
                  {entity.attributes.map(attr => (
                    <li key={attr.name} className="flex justify-between items-baseline font-mono text-sm">
                        <span className="text-slate-300">{attr.name}: <span className="text-amber-400">{attr.type}</span></span>
                        <span className="text-slate-500 italic text-xs hidden sm:inline"> // {attr.description}</span>
                    </li>
                  ))}
                </ul>
                {entity.relationships.length > 0 && <div className="mt-2 pt-2 border-t border-slate-700/50">
                    <p className="text-xs text-slate-400">Relationships:</p>
                    <ul className="list-disc list-inside font-mono text-sm text-slate-300">
                        {entity.relationships.map(rel => <li key={rel}>{rel}</li>)}
                    </ul>
                </div>}
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mt-8 pt-4 flex justify-end">
        <Button onClick={() => onComplete(context)}>
          Generate MVP Code
        </Button>
      </div>
    </div>
  );
};
