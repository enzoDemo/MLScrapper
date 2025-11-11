
import React, { useState, useCallback } from 'react';
import { ProductData } from './types';
import { parseProductData } from './services/parser';
import InputSection from './components/InputSection';
import ProductDisplay from './components/ProductDisplay';
import { DownloadIcon } from './components/Icons';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [productData, setProductData] = useState<ProductData | null>(null);

  const handleExtract = useCallback(async (url: string) => {
    if (!url.trim()) {
      setError('Por favor, ingresa una URL de Mercado Libre.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setProductData(null);

    // In a real-world scenario, you'd use a CORS proxy or a backend
    // to fetch the HTML from the URL. For this demo, we'll ask the user to paste the HTML.
    // The prompt has changed to reflect this better user experience.
    try {
        // The `parseProductData` function now expects the HTML content itself.
        // We'll rename the `url` parameter to `htmlContent` in the function call
        // to make this clearer, although the input from the user is still a URL for now
        // This is a placeholder for a more complex fetch logic.
        // For this app, we assume the user will paste the HTML instead of a URL.
        const data = await parseProductData(url); // `url` here is actually the HTML content
        setProductData(data);
    } catch (e) {
        if (e instanceof Error) {
            setError(e.message);
        } else {
            setError('Ocurrió un error inesperado al procesar el HTML.');
        }
    } finally {
        setIsLoading(false);
    }
  }, []);

  const handleDownloadJson = useCallback(() => {
    if (!productData) return;
    try {
      const jsonString = JSON.stringify(productData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const sanitizedTitle = productData.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      link.download = `${sanitizedTitle}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      setError('No se pudo generar el archivo JSON.');
      console.error(e);
    }
  }, [productData]);
  
  const handleReset = useCallback(() => {
    setProductData(null);
    setError(null);
    setIsLoading(false);
  }, []);


  return (
    <div className="min-h-screen font-sans text-slate-800">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-sky-600">Extractor de Productos de Mercado Libre</h1>
          <p className="text-slate-500 mt-1">Pega el código fuente HTML de la página del producto para extraer su información.</p>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {!productData && (
             <InputSection onExtract={handleExtract} isLoading={isLoading} error={error} />
        )}
       
        {productData && (
          <div className="bg-white p-6 rounded-xl shadow-lg transition-all duration-500 animate-fade-in">
            <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-sky-700">Información Extraída</h2>
                <div className="flex space-x-2">
                    <button
                        onClick={handleDownloadJson}
                        className="flex items-center justify-center px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition-colors duration-200"
                    >
                        <DownloadIcon />
                        <span className="ml-2">Descargar JSON</span>
                    </button>
                    <button
                        onClick={handleReset}
                        className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-opacity-75 transition-colors duration-200"
                    >
                        Limpiar
                    </button>
                </div>
            </div>
            <ProductDisplay product={productData} />
          </div>
        )}
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm">
        <p>Desarrollado por un Ingeniero Frontend de clase mundial.</p>
      </footer>
    </div>
  );
};

export default App;
