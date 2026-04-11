
import React from 'react';
import { CheckIcon } from './icons/CheckIcon';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="space-y-4 md:flex md:space-x-8 md:space-y-0">
        {steps.map((step, stepIdx) => (
          <li key={step} className="md:flex-1">
            {currentStep > stepIdx ? (
              <div className="group flex flex-col border-l-4 border-indigo-600 py-2 pl-4 md:border-l-0 md:border-t-4 md:pl-0 md:pt-4 md:pb-0">
                <span className="text-sm font-medium text-indigo-400">{`Step ${stepIdx + 1}`}</span>
                <span className="text-sm font-medium text-slate-200">{step}</span>
              </div>
            ) : currentStep === stepIdx ? (
              <div
                className="flex flex-col border-l-4 border-indigo-600 py-2 pl-4 md:border-l-0 md:border-t-4 md:pl-0 md:pt-4 md:pb-0"
                aria-current="step"
              >
                <span className="text-sm font-medium text-indigo-400">{`Step ${stepIdx + 1}`}</span>
                <span className="text-sm font-medium text-slate-200">{step}</span>
              </div>
            ) : (
              <div className="group flex flex-col border-l-4 border-slate-700 py-2 pl-4 md:border-l-0 md:border-t-4 md:pl-0 md:pt-4 md:pb-0">
                <span className="text-sm font-medium text-slate-500">{`Step ${stepIdx + 1}`}</span>
                <span className="text-sm font-medium text-slate-400">{step}</span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
