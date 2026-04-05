import React from 'react';
import styles from './InputPage.module.css';

export default function InputPage({ apiKey, setApiKey, resume, setResume, jobDesc, setJobDesc, onAnalyze, error }) {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <title>Resume</title>
        <div className={styles.badge}>getting u hired</div>
        <h1 className={styles.title}>Resume</h1>
        <p className={styles.sub}>Paste your resume + a job description. We'll score it, mark every change, then rewrite it.</p>
      </div>

      <div className={styles.apiRow}>
        <div className={styles.apiIcon}>⌗</div>
        <input
          type="password"
          className={styles.apiInput}
          placeholder="Groq API key — gsk_..."
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
        />
        <a href="https://console.groq.com" className={styles.apiLink} target="_blank" rel="noreferrer">Get free key ↗</a>
      </div>

      <div className={styles.panels}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelNum}>01</span>
            <span className={styles.panelLabel}>Your resume</span>
          </div>
          <textarea
            className={styles.textarea}
            placeholder={"Paste your full resume here...\n\nInclude:\n• Contact info\n• Work experience\n• Skills\n• Education\n• Projects"}
            value={resume}
            onChange={e => setResume(e.target.value)}
          />
          <div className={styles.charCount}>{resume.length > 0 ? `${resume.split(/\s+/).filter(Boolean).length} words` : 'Empty'}</div>
        </div>

        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerVs}>VS</span>
          <div className={styles.dividerLine} />
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelNum}>02</span>
            <span className={styles.panelLabel}>Job description</span>
          </div>
          <textarea
            className={styles.textarea}
            placeholder={"Paste the full job posting here...\n\nInclude:\n• Role title & company\n• Responsibilities\n• Requirements\n• Preferred qualifications"}
            value={jobDesc}
            onChange={e => setJobDesc(e.target.value)}
          />
          <div className={styles.charCount}>{jobDesc.length > 0 ? `${jobDesc.split(/\s+/).filter(Boolean).length} words` : 'Empty'}</div>
        </div>
      </div>

      {error && (
        <div className={styles.error}>
          <span>⚠</span> {error}
        </div>
      )}

      <div className={styles.cta}>
        <button className={styles.analyzeBtn} onClick={onAnalyze}>
          <span>Analyze &amp; Tailor Resume</span>
          <span className={styles.btnArrow}>→</span>
        </button>
        <p className={styles.ctaSub}>3 steps · ~15 seconds · runs entirely in your browser</p>
      </div>
    </div>
  );
}
