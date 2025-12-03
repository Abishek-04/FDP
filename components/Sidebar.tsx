import React, { useMemo, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Search, Code, CheckCircle } from 'lucide-react';
import { Topic } from '../types';
import { TOPICS } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile: () => void;
  isPresentationMode: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onCloseMobile, isPresentationMode }) => {
  const [search, setSearch] = useState("");

  const filteredTopics = useMemo(() => {
    if (!search) return TOPICS;
    const lower = search.toLowerCase();
    return TOPICS.filter(t => 
      t.title.toLowerCase().includes(lower) || 
      t.badges?.some(b => b.toLowerCase().includes(lower))
    );
  }, [search]);

  if (isPresentationMode) {
    // In presentation mode, we might want a minimal sidebar or none at all.
    // For now, we'll keep it but make it very slim if needed, or normal.
    // Let's hide it completely on mobile-ish widths in presentation mode logic usually handled by parent layout.
  }

  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:h-[calc(100vh-64px)]
      `}
    >
      <div className="flex flex-col h-full">
        {/* Search */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filter topics..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-brand-500 text-slate-700 dark:text-slate-200 placeholder-slate-400"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {filteredTopics.length === 0 && (
            <p className="text-center text-sm text-slate-500 py-8">No topics found.</p>
          )}

          {filteredTopics.map((topic) => (
            <NavLink
              key={topic.id}
              to={`/topic/${topic.id}`}
              onClick={onCloseMobile}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors
                ${isActive 
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive ? <Code className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
                  <span>{topic.title}</span>
                  {topic.badges?.includes("Advanced") && (
                     <span className="ml-auto text-[10px] uppercase bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 px-1.5 py-0.5 rounded">Adv</span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400 dark:text-slate-600 text-center">
          Classory React FDP v1.0
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;