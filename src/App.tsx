import { useState, useEffect } from 'react';
import { Disclaimer } from './components/Disclaimer';
import { TriageForm } from './components/TriageForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { MetricsPanel } from './components/MetricsPanel';
import { initializeEngine, getTriagePredictions, calculateMetrics } from './lib/triage-engine';
import { TriageResult, ModelMetrics, TriageData } from './lib/types';
import { Toaster } from 'sonner';
import { Stethoscope } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [results, setResults] = useState<TriageResult | null>(null);
  const [metrics, setMetrics] = useState<{ modelA: ModelMetrics, modelB: ModelMetrics } | null>(null);
  const [dataset, setDataset] = useState<TriageData[]>([]);

  useEffect(() => {
    const init = async () => {
      try {
        const data = await initializeEngine();
        setDataset(data);
        setMetrics(calculateMetrics(data));
      } catch (error) {
        console.error('Failed to initialize engine:', error);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

  const handleTriage = (text: string) => {
    const pred = getTriagePredictions(text);
    setResults(pred);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container max-w-2xl mx-auto px-4 h-16 flex items-center gap-2">
          <Stethoscope className="w-6 h-6 text-primary" />
          <h1 className="font-bold text-xl tracking-tight">Pidgin Symptom Triage</h1>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 pt-8">
        <Disclaimer />

        <div className="relative h-48 md:h-64 overflow-hidden rounded-xl mb-8 shadow-md">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/d97fc553-b615-48fe-b6f1-4e87933e65c4/hero-image-82eb8dc2-1783246474696.webp" 
            alt="Community health workers" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-6">
            <h2 className="text-white text-2xl font-bold">Better Health Care for Everyone</h2>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8">
          <TriageForm onTriage={handleTriage} isLoading={isLoading} />
          
          {results && <ResultsDisplay results={results} />}
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-sm border p-6 text-center">
          <h2 className="text-lg font-bold mb-4">How E De Work?</h2>
          <div className="max-w-md mx-auto mb-4 rounded-lg overflow-hidden border">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/d97fc553-b615-48fe-b6f1-4e87933e65c4/triage-process-illustration-362adee7-1783246474130.webp" 
              alt="Triage Process Illustration" 
              className="w-full h-auto"
            />
          </div>
          <p className="text-sm text-slate-600">
            Just tell us how you de feel for Pidgin. Our AI go look am, check am twice, and tell you how urgent e be.
          </p>
        </div>

        {metrics && (
          <div className="mt-12">
            <h2 className="text-lg font-bold mb-4 px-1">Model Performance & Monitoring</h2>
            <MetricsPanel metrics={metrics} />
            <p className="mt-4 text-xs text-muted-foreground text-center px-4">
              Note: Accuracy is measured on local Pidgin dataset. 
              Model B uses TF-IDF vectorization which better handles slang variations.
            </p>
          </div>
        )}
      </main>
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
