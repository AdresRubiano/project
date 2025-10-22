import React from 'react';
import { LogIn } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <LogIn className="w-8 h-8 text-indigo-600" />
            <span className="text-xl font-bold text-zinc-800">AuthApp</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-slate-400 hover:text-zinc-800 transition-colors">
              Home
            </a>
            <a href="#" className="text-slate-400 hover:text-zinc-800 transition-colors">
              About
            </a>
            <a href="#" className="text-slate-400 hover:text-zinc-800 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;