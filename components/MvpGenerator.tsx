
import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { CodeIcon } from './icons/CodeIcon';

interface MvpGeneratorProps {
  onComplete: () => void;
}

const TASKS = [
  "Scaffolding project structure...",
  "Generating data models and migrations...",
  "Building API endpoints...",
  "Creating UI components...",
  "Writing unit and integration tests...",
  "Configuring CI/CD pipeline...",
  "Provisioning infrastructure with IaC...",
  "Seeding database with sample data...",
  "Finalizing documentation..."
];

export const MvpGenerator: React.FC<MvpGeneratorProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentTask, setCurrentTask] = useState(TASKS[0]);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (progress < 100) {
      const interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + (100 / TASKS.length / 5); // slow it down
          if (newProgress >= 100) {
            clearInterval(interval);
            setIsFinished(true);
            return 100;
          }
          const taskIndex = Math.floor(newProgress / (100 / TASKS.length));
          setCurrentTask(TASKS[taskIndex]);
          return newProgress;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [progress]);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6">
            <CodeIcon className="w-8 h-8 text-indigo-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">{isFinished ? "Code Generation Complete!" : "Generating Your AI-Coded MVP"}</h2>
        <p className="text-slate-400 mb-8 max-w-2xl">{isFinished ? "Your clean, modular codebase is ready. All assets have been prepared." : "This might take a moment. We're writing clean code, tests, and infrastructure definitions for you."}</p>

        <div className="w-full max-w-md">
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-slate-300">{currentTask}</span>
                <span className="text-sm font-medium text-indigo-400">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300 ease-linear" style={{ width: `${progress}%` }}></div>
            </div>
        </div>

        {isFinished && (
            <div className="mt-8">
                <Button onClick={onComplete}>
                    View Project Summary
                </Button>
            </div>
        )}
    </div>
  );
};
