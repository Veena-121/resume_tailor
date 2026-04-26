import React, { useState } from 'react';
import styles from './TailoredResume.module.css';

export default function TailoredResume({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tailored_resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <span className={styles.toolbarLabel}>Tailored resume</span>
          <span className={styles.toolbarBadge}>Optimized</span>
        </div>
        <div className={styles.toolbarRight}>
          <button className={styles.toolBtn} onClick={handleCopy}>
            {copied ? '✓ Copied' : '⎘ Copy'}
          </button>
          <button className={styles.toolBtn} onClick={handleDownload}>
            ↓ Download .txt
          </button>
        </div>
      </div>
      <pre className={styles.resumeText}>{text}</pre>
    </div>
  );
}
