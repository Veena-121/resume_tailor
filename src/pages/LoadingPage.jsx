import React from 'react';
import { STEPS } from '../hooks/useResumeAnalysis';
import styles from './LoadingPage.module.css';

const PIPELINE = [
  { key: STEPS.SCORING,    label: 'Reading & scoring',   desc: 'Extracting keywords, comparing skills, computing ATS match score' },
  { key: STEPS.ANNOTATING, label: 'Marking changes',     desc: 'Annotating every line with keep / improve / remove instructions' },
  { key: STEPS.TAILORING,  label: 'Rewriting resume',    desc: 'Generating fully tailored resume optimized for this role' },
];

function stepStatus(pipelineStep, currentStep) {
  const order = [STEPS.SCORING, STEPS.SCORED, STEPS.ANNOTATING, STEPS.ANNOTATED, STEPS.TAILORING, STEPS.DONE];
  const curr = order.indexOf(currentStep);
  const loading = [STEPS.SCORING, STEPS.ANNOTATING, STEPS.TAILORING];
  const done = [STEPS.SCORED, STEPS.ANNOTATED, STEPS.DONE];

  if (loading.includes(currentStep) && currentStep === pipelineStep) return 'active';
  const doneMap = { [STEPS.SCORING]: STEPS.SCORED, [STEPS.ANNOTATING]: STEPS.ANNOTATED, [STEPS.TAILORING]: STEPS.DONE };
  if (done.includes(currentStep)) {
    const doneSteps = Object.entries(doneMap).filter(([, d]) => order.indexOf(d) <= curr).map(([k]) => k);
    if (doneSteps.includes(pipelineStep)) return 'done';
  }
  const activeIdx = loading.indexOf(currentStep);
  const pipelineIdx = loading.indexOf(pipelineStep);
  if (activeIdx > pipelineIdx) return 'done';
  return 'pending';
}

export default function LoadingPage({ step, loadingMsg, progress }) {
  return (
    <div className={styles.page}>
      <div className={styles.center}>
        <div className={styles.logo}>
          <span className={styles.logoText}>Analyzing</span>
          <span className={styles.logoDot} />
          <span className={styles.logoDot} style={{ animationDelay: '0.2s' }} />
          <span className={styles.logoDot} style={{ animationDelay: '0.4s' }} />
        </div>

        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
        <div className={styles.progressLabel}>{Math.round(progress)}%</div>

        <div className={styles.pipeline}>
          {PIPELINE.map((s, i) => {
            const status = stepStatus(s.key, step);
            return (
              <div key={s.key} className={`${styles.pipelineStep} ${styles[status]}`}>
                <div className={styles.stepLeft}>
                  <div className={styles.stepNum}>
                    {status === 'done' ? '✓' : status === 'active' ? <span className={styles.spinner} /> : i + 1}
                  </div>
                  {i < PIPELINE.length - 1 && <div className={styles.stepLine} />}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepLabel}>{s.label}</div>
                  <div className={styles.stepDesc}>{s.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.msg}>{loadingMsg}</div>
      </div>
    </div>
  );
}
