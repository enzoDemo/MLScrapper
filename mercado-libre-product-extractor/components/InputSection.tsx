
import React, { useState } from 'react';
import Spinner from './Spinner';

interface InputSectionProps {
  onExtract: (htmlContent: string) => void;
  isLoading: boolean;
  error: string | null;
}

const InputSection: React.FC<InputSectionProps> = ({ onExtract, isLoading, error }) => {
  const [htmlContent, setHtmlContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExtract(htmlContent);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg transition-all duration-500">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="html-input" className="block text-lg font-medium text-slate-700 mb-2">
            Código Fuente HTML
          </label>
          <textarea
            id="html-input"
            value={htmlContent}
            onChange={(e) => setHtmlContent(e.target.value)}
            placeholder="Pega el código fuente completo de la página de producto de Mercado Libre aquí... (Click derecho en la página > Ver código fuente de la página)"
            className="w-full h-64 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-shadow duration-200 resize-y text-sm font-mono bg-slate-50"
            disabled={isLoading}
          />
        </div>
        
        {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded-md" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
            </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-sky-600 text-white font-bold rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-75 transition-colors duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed"
          >
            {isLoading ? <Spinner /> : 'Extraer Información'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputSection;
