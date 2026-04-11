
import React from 'react';
import { RocketIcon } from './icons/RocketIcon';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4">
        <RocketIcon className="w-10 h-10 text-indigo-400" />
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">ProtoGenius</h1>
      </div>
      <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
        From Idea to Orchestrated, Strategy-Validated MVP 🚀
      </p>
    </header>
  );
};
