import { TriageResult } from '@/lib/types';
import { ResultCard } from './ResultCard';
import { motion } from 'framer-motion';

interface ResultsDisplayProps {
  results: TriageResult;
}

export function ResultsDisplay({ results }: ResultsDisplayProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ResultCard title="Model A (LR)" prediction={results.modelA.top} />
        <ResultCard title="Model B (NB)" prediction={results.modelB.top} />
      </div>
      
      {results.modelA.top.label !== results.modelB.top.label && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-blue-800 text-sm">
          <strong>Note:</strong> The two models disagree. Please see a health worker to find out what is wrong.
        </div>
      )}
    </motion.div>
  );
}
