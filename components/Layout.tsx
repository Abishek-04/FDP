import React, { useState } from 'react';
import { Menu, Moon, Sun, Monitor, X, GraduationCap } from 'lucide-react';
import { AppState } from '../types';
import Sidebar from './Sidebar';

interface LayoutProps extends AppState {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  isDarkMode, 
  toggleTheme, 
  isPresentationMode, 
  togglePresentationMode 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? 'dark' : ''} bg-gray-50 dark:bg-slate-950 transition-colors duration-200`}>
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-16 shadow-sm">
        <div className="flex items-center justify-between h-full px-4 md:px-6">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            
            <div className="flex items-center gap-2">
              <div className="bg-brand-600 text-white p-1.5 rounded-lg">
                <GraduationCap size={20} />
              </div>
              <div className="leading-none">
                <h1 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Classory</h1>
                <span className="text-[10px] font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">React FDP Hub</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            
            {/* Presentation Mode Toggle */}
            <button
              onClick={togglePresentationMode}
              className={`
                flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all
                ${isPresentationMode 
                  ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-400 dark:bg-amber-900 dark:text-amber-200' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'}
              `}
              title="Toggle Presentation Mode (Larger text, simpler UI)"
            >
              <Monitor size={14} />
              <span className="hidden sm:inline">Present</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Sidebar */}
        <Sidebar 
          isOpen={isSidebarOpen} 
          onCloseMobile={() => setIsSidebarOpen(false)}
          isPresentationMode={isPresentationMode}
        />

        {/* Content Area */}
        <main className={`
          flex-1 overflow-y-auto overflow-x-hidden relative
          ${isPresentationMode ? 'text-lg' : 'text-base'}
        `}>
          {children}
        </main>

        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Layout;