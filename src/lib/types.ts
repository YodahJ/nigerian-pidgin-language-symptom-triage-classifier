export type Urgency = 'urgent' | 'see_doctor_soon' | 'self_care';

export interface Prediction {
  label: string;
  confidence: number;
  urgency: Urgency;
}

export interface ModelResult {
  top: Prediction;
  differentials: Prediction[];
}

export interface TriageResult {
  modelA: ModelResult;
  modelB: ModelResult;
}

export interface ModelMetrics {
  accuracy: number;
  underTriageRate: number;
  totalSamples: number;
}

export interface TriageData {
  text: string;
  label: string;
}
