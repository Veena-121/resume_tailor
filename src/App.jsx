import React from 'react';
import './styles/globals.css';
import { useResumeAnalysis, STEPS } from './hooks/useResumeAnalysis';
import InputPage from './pages/InputPage';
import LoadingPage from './pages/LoadingPage';
import ResultsPage from './pages/ResultsPage';

export default function App() {
  const analysis = useResumeAnalysis();

  const {
    step, loadingMsg, progress,
    apiKey, setApiKey,
    resume, setResume,
    jobDesc, setJobDesc,
    scoreData, annotationData, tailoredResume,
    runFullAnalysis, reset,
    error,
  } = analysis;

  const isLoading = [STEPS.SCORING, STEPS.ANNOTATING, STEPS.TAILORING].includes(step);
  const isDone = step === STEPS.DONE;

  if (isLoading || [STEPS.SCORED, STEPS.ANNOTATED].includes(step)) {
    return <LoadingPage step={step} loadingMsg={loadingMsg} progress={progress} />;
  }

  if (isDone) {
    return (
      <ResultsPage
        scoreData={scoreData}
        annotationData={annotationData}
        tailoredResume={tailoredResume}
        onReset={reset}
      />
    );
  }

  return (
    <InputPage
      apiKey={apiKey} setApiKey={setApiKey}
      resume={resume} setResume={setResume}
      jobDesc={jobDesc} setJobDesc={setJobDesc}
      onAnalyze={runFullAnalysis}
      error={error}
    />
  );
}
