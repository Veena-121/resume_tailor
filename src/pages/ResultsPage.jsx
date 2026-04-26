import React, { useState } from 'react';
import ScoreCard from '../components/ScoreCard';
import AnnotationsPanel from '../components/AnnotationsPanel';
import TailoredResume from '../components/TailoredResume';
import styles from './ResultsPage.module.css';

const TABS = [
  { id: 'score',       label: '01 — Score',       icon: '◎' },
  { id: 'changes',     label: '02 — Changes',      icon: '△' },
  { id: 'tailored',    label: '03 — Tailored',     icon: '✦' },
];

export default function ResultsPage({ scoreData, annotationData, tailoredResume, onReset }) {
  const [tab, setTab] = useState('score');

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topLeft}>
          <span className={styles.topLabel}>Resume Tailor</span>
          <span className={styles.topSep}>·</span>
          <span className={styles.topRole}>{scoreData?.jobTitle || 'Analysis complete'}</span>
        </div>
        <button className={styles.resetBtn} onClick={onReset}>← New analysis</button>
      </div>

      <div className={styles.tabs}>
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${tab === t.id ? styles.tabActive : ''}`}
            onClick={() => setTab(t.id)}
          >
            <span className={styles.tabIcon}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {tab === 'score' && <ScoreCard data={scoreData} />}
        {tab === 'changes' && <AnnotationsPanel data={annotationData} />}
        {tab === 'tailored' && <TailoredResume text={tailoredResume} />}
      </div>

      {/* Step nav */}
      <div className={styles.stepNav}>
        {TABS.map((t, i) => (
          <React.Fragment key={t.id}>
            <button
              className={`${styles.stepBtn} ${tab === t.id ? styles.stepActive : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
            {i < TABS.length - 1 && <span className={styles.stepArrow}>›</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
