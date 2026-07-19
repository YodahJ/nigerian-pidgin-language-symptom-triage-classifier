import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function Disclaimer() {
  return (
    <Alert variant="destructive" className="mb-6">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Medical Disclaimer</AlertTitle>
      <AlertDescription>
        This tool uses AI to help you understand your symptoms but is NOT a doctor. 
        Always consult a qualified medical professional for diagnosis and treatment. 
        If you are in an emergency, call your local emergency number immediately.
      </AlertDescription>
    </Alert>
  );
}
