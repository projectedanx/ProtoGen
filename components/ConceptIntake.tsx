
import React, { useState } from 'react';
import type { Concept } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';

interface ConceptIntakeProps {
  onSubmit: (data: Concept) => void;
}

export const ConceptIntake: React.FC<ConceptIntakeProps> = ({ onSubmit }) => {
  const [idea, setIdea] = useState('');
  const [industry, setIndustry] = useState('');
  const [targetUsers, setTargetUsers] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idea && industry && targetUsers) {
      onSubmit({ idea, industry, targetUsers });
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-2">Let's build your MVP blueprint.</h2>
      <p className="text-slate-400 mb-8">Start by describing your vision. The more detail, the better the AI-generated strategy.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="idea" className="block text-sm font-medium text-slate-300 mb-2">
            What's your big idea?
          </label>
          <Textarea
            id="idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="e.g., A platform for local farmers to sell produce directly to consumers."
            rows={4}
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="industry" className="block text-sm font-medium text-slate-300 mb-2">
              Industry / Market
            </label>
            <Input
              id="industry"
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g., Agri-tech, Local Commerce"
              required
            />
          </div>
          <div>
            <label htmlFor="targetUsers" className="block text-sm font-medium text-slate-300 mb-2">
              Who are your target users?
            </label>
            <Input
              id="targetUsers"
              type="text"
              value={targetUsers}
              onChange={(e) => setTargetUsers(e.target.value)}
              placeholder="e.g., Urban CSA subscribers, eco-conscious households"
              required
            />
          </div>
        </div>
        <div className="pt-4 flex justify-end">
          <Button type="submit" disabled={!idea || !industry || !targetUsers}>
            Generate Strategy
          </Button>
        </div>
      </form>
    </div>
  );
};
