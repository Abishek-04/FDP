import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { TOPICS } from '../constants';
import CodePlayground from './CodePlayground';
import TeacherNotes from './TeacherNotes';
import { AppState } from '../types';

interface TopicViewerProps {
  isPresentationMode: boolean;
}

const TopicViewer: React.FC<TopicViewerProps> = ({ isPresentationMode }) => {
  const { topicId } = useParams();
  
  // Find topic or default to introduction
  const topic = TOPICS.find(t => t.id === topicId);

  if (!topic) {
    return <Navigate to="/topic/introduction" replace />;
  }

  return (
    <div className={`max-w-5xl mx-auto pb-20 ${isPresentationMode ? 'px-8' : 'px-4 md:px-8'}`}>
      
      {/* Header Area */}
      <header className="py-8 border-b border-slate-100 dark:border-slate-800 mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {topic.badges?.map(badge => (
            <span key={badge} className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300 border border-brand-100 dark:border-brand-800">
              {badge}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
          {topic.title}
        </h1>
        {topic.subtitle && (
          <p className="text-xl text-slate-500 dark:text-slate-400 font-medium">
            {topic.subtitle}
          </p>
        )}
      </header>

      {/* Explanation Area */}
      <section className="prose dark:prose-invert max-w-none mb-10">
        <p className="lead text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
          {topic.overview}
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Key Concepts</h3>
            <ul className="space-y-2">
              {topic.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {topic.teacherNotes && !isPresentationMode && (
             <div className="bg-transparent">
                <TeacherNotes notes={topic.teacherNotes} />
             </div>
          )}
        </div>
      </section>

      {/* Examples Area */}
      <div className="space-y-16">
        {topic.examples.map((example, index) => (
          <div key={example.id} className="scroll-mt-24" id={`example-${example.id}`}>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold text-sm">
                {String.fromCharCode(65 + index)}
              </span>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                {example.title}
              </h2>
              <span className={`
                ml-auto px-2 py-1 rounded text-xs font-bold uppercase tracking-wider
                ${example.level === 'Beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : ''}
                ${example.level === 'Intermediate' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' : ''}
                ${example.level === 'Advanced' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' : ''}
              `}>
                {example.level}
              </span>
            </div>

            <div className="mb-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border-l-4 border-brand-400">
               <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {example.descriptionBullets.map((bullet, i) => (
                    <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
                       <span className="text-brand-400 font-bold">•</span> {bullet}
                    </li>
                  ))}
               </ul>
            </div>

            <CodePlayground 
              initialCode={example.initialCode} 
              isPresentationMode={isPresentationMode}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicViewer;