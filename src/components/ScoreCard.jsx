import React from 'react';
import styles from './ScoreCard.module.css';

function ScoreRing({ score }) {
  const r = 44;
  const circ = 2 * Math.PI * r;
  const fill = (score / 100) * circ;
  const color = score >= 75 ? '#d4f075' : score >= 50 ? '#ffb347' : '#ff6b6b';

  return (
    <div className={styles.ringWrap}>
      <svg width={104} height={104} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={52} cy={52} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={8} />
        <circle cx={52} cy={52} r={r} fill="none" stroke={color} strokeWidth={8}
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1s ease' }} />
      </svg>
      <div className={styles.ringLabel} style={{ color }}>
        <span className={styles.ringScore}>{score}</span>
        <span className={styles.ringPct}>/100</span>
      </div>
    </div>
  );
}

function SectionBar({ label, value }) {
  const color = value >= 75 ? '#d4f075' : value >= 50 ? '#ffb347' : '#ff6b6b';
  return (
    <div className={styles.barRow}>
      <span className={styles.barLabel}>{label}</span>
      <div className={styles.barTrack}>
        <div className={styles.barFill} style={{ width: `${value}%`, background: color }} />
      </div>
      <span className={styles.barVal} style={{ color }}>{value}</span>
    </div>
  );
}

export default function ScoreCard({ data }) {
  if (!data) return null;
  const { score, jobTitle, company, verdict, summary, strengths, matchedKeywords, missingKeywords, sectionScores, atsIssues } = data;
  const verdictClass = score >= 75 ? styles.verdictGood : score >= 50 ? styles.verdictMid : styles.verdictBad;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <div className={styles.jobTitle}>{jobTitle}{company ? ` · ${company}` : ''}</div>
          <div className={`${styles.verdict} ${verdictClass}`}>{verdict}</div>
        </div>
        <ScoreRing score={score} />
      </div>

      <p className={styles.summary}>{summary}</p>

      <div className={styles.cols}>
        <div>
          <div className={styles.sectionTitle}>Section scores</div>
          {sectionScores && Object.entries(sectionScores).map(([k, v]) => (
            <SectionBar key={k} label={k.charAt(0).toUpperCase() + k.slice(1)} value={v} />
          ))}
        </div>

        <div>
          <div className={styles.sectionTitle}>Strengths</div>
          {(strengths || []).map((s, i) => (
            <div key={i} className={styles.strength}>
              <span className={styles.checkIcon}>✓</span>
              <span>{s}</span>
            </div>
          ))}
          {(atsIssues || []).length > 0 && <>
            <div className={styles.sectionTitle} style={{ marginTop: 14 }}>ATS issues</div>
            {atsIssues.map((s, i) => (
              <div key={i} className={styles.issue}>
                <span className={styles.warnIcon}>!</span>
                <span>{s}</span>
              </div>
            ))}
          </>}
        </div>
      </div>

      <div className={styles.keywords}>
        <div>
          <div className={styles.sectionTitle}>Matched keywords</div>
          <div className={styles.tags}>
            {(matchedKeywords || []).map(k => <span key={k} className={styles.tagMatch}>{k}</span>)}
          </div>
        </div>
        <div>
          <div className={styles.sectionTitle}>Missing keywords</div>
          <div className={styles.tags}>
            {(missingKeywords || []).map(k => <span key={k} className={styles.tagMiss}>{k}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
