import { useState, useCallback } from 'react';
import { scoreResume, analyzeChanges, tailorResume } from '../utils/groq';

export const STEPS = {
  INPUT: 'input',
  SCORING: 'scoring',
  SCORED: 'scored',
  ANNOTATING: 'annotating',
  ANNOTATED: 'annotated',
  TAILORING: 'tailoring',
  DONE: 'done',
};

const STEP_LABELS = {
  scoring: 'Reading job description & scoring resume...',
  annotating: 'Marking changes needed...',
  tailoring: 'Rewriting tailored resume...',
};

export function useResumeAnalysis() {
  const [step, setStep] = useState(STEPS.INPUT);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [error, setError] = useState('');

  const [apiKey, setApiKey] = useState('');
  const [resume, setResume] = useState('');
  const [jobDesc, setJobDesc] = useState('');

  const [scoreData, setScoreData] = useState(null);
  const [annotationData, setAnnotationData] = useState(null);
  const [tailoredResume, setTailoredResume] = useState('');

  const reset = useCallback(() => {
    setStep(STEPS.INPUT);
    setError('');
    setScoreData(null);
    setAnnotationData(null);
    setTailoredResume('');
  }, []);

  // Run all 3 steps in sequence
  const runFullAnalysis = useCallback(async () => {
    if (!apiKey.trim()) { setError('Enter your Groq API key.'); return; }
    if (!resume.trim()) { setError('Paste your resume.'); return; }
    if (!jobDesc.trim()) { setError('Paste a job description.'); return; }
    setError('');

    try {
      // Step 1 — Score
      setStep(STEPS.SCORING);
      setLoadingMsg(STEP_LABELS.scoring);
      const score = await scoreResume(apiKey, resume, jobDesc);
      setScoreData(score);
      setStep(STEPS.SCORED);

      // Small pause so user can see transition
      await new Promise(r => setTimeout(r, 400));

      // Step 2 — Annotate
      setStep(STEPS.ANNOTATING);
      setLoadingMsg(STEP_LABELS.annotating);
      const annotations = await analyzeChanges(apiKey, resume, jobDesc);
      setAnnotationData(annotations);
      setStep(STEPS.ANNOTATED);

      await new Promise(r => setTimeout(r, 400));

      // Step 3 — Tailor
      setStep(STEPS.TAILORING);
      setLoadingMsg(STEP_LABELS.tailoring);
      const tailored = await tailorResume(apiKey, resume, jobDesc, annotations);
      setTailoredResume(tailored);
      setStep(STEPS.DONE);

    } catch (e) {
      setError(e.message || 'Something went wrong. Check your API key.');
      setStep(STEPS.INPUT);
    }
  }, [apiKey, resume, jobDesc]);

  const isLoading = [STEPS.SCORING, STEPS.ANNOTATING, STEPS.TAILORING].includes(step);

  const progress = {
    [STEPS.INPUT]: 0,
    [STEPS.SCORING]: 15,
    [STEPS.SCORED]: 33,
    [STEPS.ANNOTATING]: 50,
    [STEPS.ANNOTATED]: 66,
    [STEPS.TAILORING]: 80,
    [STEPS.DONE]: 100,
  }[step] || 0;

  return {
    step, loadingMsg, error, isLoading, progress,
    apiKey, setApiKey,
    resume, setResume,
    jobDesc, setJobDesc,
    scoreData, annotationData, tailoredResume,
    runFullAnalysis, reset,
  };
}
