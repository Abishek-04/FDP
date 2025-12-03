import React from 'react';
import { GraduationCap, Lightbulb, HelpCircle, AlertTriangle } from 'lucide-react';
import { TeacherNote } from '../types';

interface TeacherNotesProps {
  notes: TeacherNote;
}

const TeacherNotes: React.FC<TeacherNotesProps> = ({ notes }) => {
  return (
    <details className="group border border-amber-200 bg-amber-50 dark:bg-amber-900/10 dark:border-amber-900/30 rounded-lg open:shadow-sm transition-all duration-300">
      <summary className="flex items-center gap-2 p-3 cursor-pointer select-none text-amber-800 dark:text-amber-500 font-medium">
        <GraduationCap className="h-5 w-5" />
        <span>Teacher Notes & Delivery Tips</span>
        <span className="ml-auto text-xs text-amber-600/70 group-open:hidden">Click to expand</span>
      </summary>
      
      <div className="p-4 pt-0 text-sm space-y-4 border-t border-amber-200/50 dark:border-amber-900/30 mt-2">
        
        {/* Tips */}
        {notes.tips.length > 0 && (
          <div>
            <h4 className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-400 mb-2 mt-4">
              <Lightbulb className="h-4 w-4" /> Explanation Tips
            </h4>
            <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300 ml-1">
              {notes.tips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
          </div>
        )}

        {/* Misconceptions */}
        {notes.misconceptions.length > 0 && (
          <div>
            <h4 className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-400 mb-2">
              <AlertTriangle className="h-4 w-4" /> Common Misconceptions
            </h4>
            <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300 ml-1">
              {notes.misconceptions.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </div>
        )}

        {/* Questions */}
        {notes.questions.length > 0 && (
          <div>
            <h4 className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-400 mb-2">
              <HelpCircle className="h-4 w-4" /> Discussion Questions
            </h4>
            <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300 ml-1">
              {notes.questions.map((q, i) => <li key={i} className="italic">{q}</li>)}
            </ul>
          </div>
        )}

      </div>
    </details>
  );
};

export default TeacherNotes;