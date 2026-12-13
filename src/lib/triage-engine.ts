import { TriageData, TriageResult, Prediction, Urgency, ModelResult } from './types';
import symptomsData from '../data/symptoms.json';

// Map labels to urgency levels
const URGENCY_MAP: Record<string, Urgency> = {
  'Malaria': 'see_doctor_soon',
  'Typhoid': 'see_doctor_soon',
  'Food Poisoning': 'see_doctor_soon',
  'Asthma': 'urgent',
  'Cough/Cold': 'self_care',
  'Child Illness': 'urgent',
  'Back Pain': 'self_care',
  'Dental Issue': 'see_doctor_soon',
  'Eye Infection': 'see_doctor_soon',
  'UTI': 'see_doctor_soon',
  'Anemia': 'see_doctor_soon',
  'Arthritis': 'self_care',
  'Hypertension': 'urgent',
  'Mental Health': 'see_doctor_soon',
  'Skin Infection': 'self_care',
  'Pregnancy-related': 'urgent',
  'Diabetes': 'see_doctor_soon',
  'Ear Infection': 'self_care',
  'Pneumonia': 'urgent',
  'Hepatitis': 'see_doctor_soon',
  'Stroke': 'urgent',
  'Epilepsy': 'urgent',
  'Tuberculosis': 'see_doctor_soon',
  'Ulcer': 'see_doctor_soon',
  'Hemorrhoids': 'self_care',
  'Chickenpox': 'see_doctor_soon',
  'Measles': 'see_doctor_soon',
  'Jaundice': 'urgent',
  'Allergies': 'self_care',
  'Gonorrhea': 'see_doctor_soon',
  'Dengue Fever': 'urgent',
  'Cholera': 'urgent',
  'Meningitis': 'urgent',
  'Kidney Stones': 'urgent',
  'Heart Attack': 'urgent',
  'Sickle Cell': 'urgent',
  'Bronchitis': 'see_doctor_soon',
  'Sinusitis': 'self_care',
  'Scabies': 'self_care',
  'Gout': 'see_doctor_soon',
  'Lassa Fever': 'urgent',
  'Yellow Fever': 'urgent',
  'Whooping Cough': 'see_doctor_soon',
  'Cataract': 'see_doctor_soon',
  'Prostate Issues': 'see_doctor_soon',
  'Fibroids': 'see_doctor_soon',
  'Preeclampsia': 'urgent',
  'HIV/AIDS': 'see_doctor_soon',
  'Cancer': 'urgent',
  'Depression': 'see_doctor_soon',
  'Heart Failure': 'urgent',
  'Appendicitis': 'urgent',
  'Hernia': 'see_doctor_soon',
  'Heat Stroke': 'urgent',
  'Monkeypox': 'see_doctor_soon',
};

class BaseClassifier {
  protected vocabulary: Set<string> = new Set();
  protected classes: string[] = [];

  protected tokenize(text: string): string[] {
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(w => w.length > 0);
  }
}

// Model A: CountVectorizer + Logistic Regression (Simplified implementation)
class ModelA extends BaseClassifier {
  private weights: Record<string, Record<string, number>> = {};

  train(data: TriageData[]) {
    const labels = Array.from(new Set(data.map(d => d.label)));
    this.classes = labels;
    
    data.forEach(item => {
      const tokens = this.tokenize(item.text);
      tokens.forEach(token => this.vocabulary.add(token));
    });

    labels.forEach(label => {
      this.weights[label] = {};
      this.vocabulary.forEach(token => {
        const count = data.filter(d => d.label === label && this.tokenize(d.text).includes(token)).length;
        this.weights[label][token] = count / data.filter(d => d.label === label).length || 0;
      });
    });
  }

  predict(text: string): ModelResult {
    const tokens = this.tokenize(text);
    const scores: Record<string, number> = {};

    this.classes.forEach(label => {
      let score = 0;
      tokens.forEach(token => {
        if (this.weights[label][token]) {
          score += this.weights[label][token];
        }
      });
      scores[label] = score;
    });

    // Rank classes by score. Scores are not probabilities, so none are reported.
    const ranked = this.classes
      .map(label => ({
        label,
        urgency: URGENCY_MAP[label] || 'see_doctor_soon' as Urgency
      }))
      .sort((a, b) => scores[b.label] - scores[a.label]);

    const differentials = ranked.slice(0, 3);
    const top = differentials[0];

    return { top, differentials };
  }
}

// Model B: TF-IDF + Multinomial Naive Bayes (Simplified implementation)
class ModelB extends BaseClassifier {
  private classProbs: Record<string, number> = {};
  private wordProbs: Record<string, Record<string, number>> = {};

  train(data: TriageData[]) {
    const total = data.length;
    this.classes = Array.from(new Set(data.map(d => d.label)));
    
    // Build vocabulary from all training data
    data.forEach(d => {
      this.tokenize(d.text).forEach(token => this.vocabulary.add(token));
    });

    this.classes.forEach(label => {
      const classData = data.filter(d => d.label === label);
      this.classProbs[label] = classData.length / total;
      this.wordProbs[label] = {};
      
      const tokens: string[] = [];
      classData.forEach(d => tokens.push(...this.tokenize(d.text)));
      
      const tokenCounts: Record<string, number> = {};
      tokens.forEach(t => tokenCounts[t] = (tokenCounts[t] || 0) + 1);
      
      this.vocabulary.forEach(token => {
        this.wordProbs[label][token] = ((tokenCounts[token] || 0) + 1) / (tokens.length + this.vocabulary.size);
      });
    });
  }

  predict(text: string): ModelResult {
    const tokens = this.tokenize(text);
    const allProbs: Record<string, number> = {};

    this.classes.forEach(label => {
      let prob = Math.log(this.classProbs[label]);
      tokens.forEach(token => {
        const wordProb = this.wordProbs[label][token] || (1 / this.vocabulary.size);
        prob += Math.log(wordProb);
      });

      allProbs[label] = Math.exp(prob);
    });

    // Sort classes by posterior probability descending
    const ranked = this.classes
      .map(label => ({
        label,
        urgency: URGENCY_MAP[label] || 'see_doctor_soon' as Urgency
      }))
      .sort((a, b) => allProbs[b.label] - allProbs[a.label]);

    const differentials = ranked.slice(0, 3);
    const top = differentials[0];

    return { top, differentials };
  }
}

// Common words that say nothing about a symptom
const STOP_WORDS = new Set(('i my me e dey de don no na and or the a an is am are be for of to in on at with since ' +
  'morning night today yesterday like say wan go come get im am make very well small too much pass ' +
  'time every one two dis that wey dem you una we them abeg how far').split(' '));

let knownWords = new Set<string>();

const words = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(w => w.length > 0);

const modelA = new ModelA();
const modelB = new ModelB();

export async function initializeEngine() {
  const data = symptomsData as TriageData[];
  modelA.train(data);
  modelB.train(data);
  knownWords = new Set(data.flatMap(d => words(d.text)).filter(w => !STOP_WORDS.has(w)));
  return data;
}

// Returns null when the models have too little to go on
export function getTriagePredictions(text: string): TriageResult | null {
  const informative = new Set(words(text).filter(w => knownWords.has(w)));
  if (informative.size === 0) return null;

  const a = modelA.predict(text);
  const b = modelB.predict(text);
  // If neither model's answer is in the other's top three, treat it as unclear
  const agree = a.differentials.some(d => d.label === b.top.label) ||
    b.differentials.some(d => d.label === a.top.label);
  return agree ? { modelA: a, modelB: b } : null;
}
