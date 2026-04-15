import React, { useState } from 'react';
import styles from './AnnotationsPanel.module.css';

const STATUS_META = {
  keep:    { label: 'KEEP',    color: styles.keep,    icon: '✓' },
  improve: { label: 'IMPROVE', color: styles.improve, icon: '↑' },
  remove:  { label: 'REMOVE',  color: styles.remove,  icon: '✕' },
  missing: { label: 'ADD',     color: styles.missing, icon: '+' },
};

const PRIORITY_META = {
  high:   { label: 'high',   color: '#ff6b6b' },
  medium: { label: 'med',    color: '#ffb347' },
  low:    { label: 'low',    color: '#7eb8f7' },
};

function AnnotationRow({ item, index }) {
  const [open, setOpen] = useState(item.status !== 'keep');
  const meta = STATUS_META[item.status] || STATUS_META.improve;
  const pri = PRIORITY_META[item.priority] || PRIORITY_META.medium;
  const isKeep = item.status === 'keep';

  return (
    <div className={`${styles.row} ${isKeep && !open ? styles.rowCollapsed : ''}`}>
      <div className={styles.rowHeader} onClick={() => setOpen(o => !o)}>
        <div className={styles.rowLeft}>
          <span className={`${styles.statusBadge} ${meta.color}`}>
            <span className={styles.statusIcon}>{meta.icon}</span>
            {meta.label}
          </span>
          {!isKeep && (
            <span className={styles.priorityDot} style={{ background: pri.color }} title={pri.label} />
          )}
          <span className={styles.lineText}>{item.line}</span>
        </div>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>›</span>
      </div>

      {open && (
        <div className={styles.rowBody}>
          <div className={styles.comment}>{item.comment}</div>
          {item.suggestion && (
            <div className={styles.suggestion}>
              <span className={styles.sugLabel}>Suggested rewrite</span>
              <div className={styles.sugText}>{item.suggestion}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AnnotationsPanel({ data }) {
  const [filter, setFilter] = useState('all');
  if (!data) return null;

  const { annotations = [], topChanges = [] } = data;
  const counts = annotations.reduce((acc, a) => { acc[a.status] = (acc[a.status] || 0) + 1; return acc; }, {});
  const filtered = filter === 'all' ? annotations : annotations.filter(a => a.status === filter);

  return (
    <div className={styles.panel}>
      {topChanges.length > 0 && (
        <div className={styles.topChanges}>
          <div className={styles.topTitle}>Top changes needed</div>
          {topChanges.slice(0, 5).map((c, i) => (
            <div key={i} className={styles.topChange}>
              <span className={styles.topNum}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <div className={styles.topChangeText}>{c.change}</div>
                <div className={styles.topImpact}>{c.impact}</div>
              </div>
              <span className={styles.topPri} style={{ color: PRIORITY_META[c.priority]?.color || '#ffb347' }}>
                {c.priority}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className={styles.filterBar}>
        {['all', 'improve', 'missing', 'remove', 'keep'].map(f => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? `All (${annotations.length})` : `${STATUS_META[f]?.label} (${counts[f] || 0})`}
          </button>
        ))}
      </div>

      <div className={styles.rows}>
        {filtered.map((item, i) => <AnnotationRow key={i} item={item} index={i} />)}
        {filtered.length === 0 && <div className={styles.empty}>No items in this category</div>}
      </div>
    </div>
  );
}
