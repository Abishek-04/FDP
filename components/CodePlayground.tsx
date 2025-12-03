import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Editor from 'react-simple-code-editor';
import { Play, RotateCcw, Copy, Check, Terminal } from 'lucide-react';

// Extend Window interface for globals loaded via script tags
declare global {
  interface Window {
    Prism: any;
    Babel: any;
  }
}

interface CodePlaygroundProps {
  initialCode: string;
  isPresentationMode: boolean;
}

const CodePlayground: React.FC<CodePlaygroundProps> = ({ initialCode, isPresentationMode }) => {
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState<string | null>(null);
  const [ElementToRender, setElementToRender] = useState<React.ReactNode | null>(null);
  const [key, setKey] = useState(0); // Force re-mount of preview on run
  const [copied, setCopied] = useState(false);

  // When initialCode changes (new example loaded), reset everything
  useEffect(() => {
    setCode(initialCode);
    setElementToRender(null);
    setError(null);
    handleRun(initialCode);
  }, [initialCode]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode(initialCode);
    handleRun(initialCode);
  };

  const handleRun = useCallback((codeToRun: string) => {
    setError(null);
    try {
      if (!window.Babel) {
        throw new Error("Babel is not loaded. Please check your internet connection.");
      }

      // 1. Remove imports from the source code
      // We manually inject dependencies (React, useState, etc.) into the function scope.
      // We strip imports so they don't conflict or compile to 'require' calls which fail.
      let codeWithoutImports = codeToRun.replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '');
      // Remove side-effect imports (e.g. import './style.css')
      codeWithoutImports = codeWithoutImports.replace(/import\s+['"].*?['"];?/g, '');

      // 2. Transpile using Babel Standalone
      // Force CommonJS so 'export default' becomes 'exports.default = ...'
      const transformed = window.Babel.transform(codeWithoutImports, {
        presets: [
          'react', 
          ['env', { modules: 'commonjs' }]
        ],
        filename: 'example.tsx',
      }).code;

      // 3. Create a Function that wraps the transpiled code
      // We inject React hooks and a mocked 'exports' object
      const func = new Function(
        'React', 
        'useState', 
        'useEffect', 
        'useRef',
        'useMemo',
        'useCallback',
        'exports', 
        transformed
      );
      
      const exports: { default?: React.ComponentType } = {};
      
      // 4. Execute the function to populate 'exports'
      func(
        React, 
        React.useState, 
        React.useEffect, 
        React.useRef,
        React.useMemo,
        React.useCallback,
        exports
      );

      // 5. Retrieve the component
      const Component = exports.default;

      if (!Component) {
        throw new Error("Could not find a default export. Please ensure you have 'export default ComponentName;' at the end.");
      }

      setElementToRender(<Component />);
      setKey(prev => prev + 1);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while compiling.");
    }
  }, []);

  return (
    <div className={`grid ${isPresentationMode ? 'grid-cols-1 gap-6' : 'grid-cols-1 xl:grid-cols-2 gap-4'} mt-6`}>
      
      {/* Editor Section */}
      <div className="flex flex-col border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Editor (JSX)</span>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleReset}
              className="p-1.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-colors"
              title="Reset Code"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button 
              onClick={handleCopy}
              className="p-1.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-colors"
              title="Copy Code"
            >
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </button>
            <button 
              onClick={() => handleRun(code)}
              className="flex items-center gap-2 px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded shadow-sm transition-all active:scale-95 ml-2"
            >
              <Play className="h-3 w-3 fill-current" />
              RUN
            </button>
          </div>
        </div>

        {/* Editor Area */}
        <div className="relative flex-1 min-h-[300px] max-h-[500px] overflow-auto bg-[#fafafa] dark:bg-[#0d1117]">
          <Editor
            value={code}
            onValueChange={code => setCode(code)}
            highlight={code => {
              if (window.Prism && window.Prism.languages.jsx) {
                return window.Prism.highlight(code, window.Prism.languages.jsx, 'jsx');
              }
              if (window.Prism && window.Prism.languages.javascript) {
                return window.Prism.highlight(code, window.Prism.languages.javascript, 'javascript');
              }
              return code;
            }}
            padding={20}
            className="font-mono text-sm leading-relaxed"
            style={{
              fontFamily: '"Fira Code", "Fira Mono", monospace',
              fontSize: isPresentationMode ? 16 : 14,
            }}
          />
        </div>
      </div>

      {/* Preview Section */}
      <div className="flex flex-col border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Live Preview</span>
          {error && <span className="text-xs font-bold text-red-500 flex items-center gap-1"><Terminal className="h-3 w-3"/> Error</span>}
        </div>

        <div className="flex-1 min-h-[300px] p-6 bg-slate-50 dark:bg-[#0f172a]/50 relative overflow-auto">
          {error ? (
            <div className="absolute inset-0 p-6 bg-red-50/90 dark:bg-red-900/20 backdrop-blur-sm">
              <div className="text-red-600 dark:text-red-400 font-mono text-sm whitespace-pre-wrap break-all">
                {error}
              </div>
            </div>
          ) : (
            <div key={key} className="h-full">
              <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700/50 min-h-full">
                {ElementToRender}
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default CodePlayground;