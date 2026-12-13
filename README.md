# Pidgin Symptom Triage

A prototype web app that takes a symptom description in Nigerian Pidgin and suggests a possible cause and how urgently to seek care.

**This is not a medical device. It has not been clinically validated and its accuracy has not been measured. Do not rely on it for health decisions.**

## How it works

Two small models are trained in the browser on `src/data/symptoms.json` (340 example sentences, 55 labels, some with a single example):

- Model A: word-presence scoring per label
- Model B: multinomial Naive Bayes on word counts

The app says it is not sure when the text has no recognised symptom words, or when the models disagree widely. These checks are simple and will miss cases. Negation ("I no get fever") is not understood.

## Run locally

```bash
npm install
npm run dev
```

## Before real use

- Have a clinician review the data and the urgency level for each label
- Measure accuracy and under-triage on a held-out test set
- Add rules that flag emergency symptoms regardless of the model
