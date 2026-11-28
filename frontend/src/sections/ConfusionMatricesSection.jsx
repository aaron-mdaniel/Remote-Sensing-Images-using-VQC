import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Grid } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { CONFUSION_MATRICES } from '../data/projectData';

function MatrixCard({ data, accentColor }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
        <h3 className="card-title" style={{ marginBottom: 0 }}>{data.title}</h3>
        <span className="tag tag-neutral mono" style={{ fontSize: '0.75rem', color: accentColor }}>
          {data.accuracyText}
        </span>
      </div>

      <div className="cm-image-box" style={{ marginBottom: 16 }}>
        <img src={data.image} alt={data.title} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 8,
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
          }}
        >
          <div className="mono" style={{ fontSize: '0.72rem', color: '#34d399' }}>
            TN · Forest (0) → Forest (0)
          </div>
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700 }}>{data.tn}</div>
        </div>
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 8,
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
          }}
        >
          <div className="mono" style={{ fontSize: '0.72rem', color: '#fbbf24' }}>
            FP · Forest (0) → Highway (1)
          </div>
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700 }}>{data.fp}</div>
        </div>
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 8,
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
          }}
        >
          <div className="mono" style={{ fontSize: '0.72rem', color: '#fbbf24' }}>
            FN · Highway (1) → Forest (0)
          </div>
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700 }}>{data.fn}</div>
        </div>
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 8,
            background: 'rgba(56, 189, 248, 0.08)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
          }}
        >
          <div className="mono" style={{ fontSize: '0.72rem', color: '#38bdf8' }}>
            TP · Highway (1) → Highway (1)
          </div>
          <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700 }}>{data.tp}</div>
        </div>
      </div>
    </div>
  );
}

export default function ConfusionMatricesSection() {
  const [showDefinitions, setShowDefinitions] = useState(true);

  return (
    <section id="confusion-matrices" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="06 · Confusion Matrices"
          title="Class-Level Error Analysis on the Held-Out Test Set"
          subtitle="Side-by-side confusion matrix artifacts generated directly from results/test_predictions.csv across 450 Forest (0) and 375 Highway (1) test samples."
        />

        <div className="grid-2" style={{ marginBottom: 24 }}>
          <MatrixCard data={CONFUSION_MATRICES.hybrid} accentColor="#a78bfa" />
          <MatrixCard data={CONFUSION_MATRICES.svm} accentColor="#38bdf8" />
        </div>

        {/* Confusion Matrix Quadrant Explanations */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Grid size={18} color="#38bdf8" />
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Interpreting Confusion Matrix Terms (Forest = 0, Highway = 1)
              </h3>
            </div>
            <button
              type="button"
              className="expand-btn"
              style={{ marginTop: 0 }}
              onClick={() => setShowDefinitions((prev) => !prev)}
            >
              {showDefinitions ? (
                <>
                  Hide Details <ChevronUp size={16} />
                </>
              ) : (
                <>
                  Show Details <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>

          {showDefinitions && (
            <div className="grid-4" style={{ marginTop: 18 }}>
              <div style={{ padding: 14, borderRadius: 8, background: 'rgba(6,10,19,0.55)', border: '1px solid var(--border-subtle)' }}>
                <div className="mono" style={{ fontSize: '0.78rem', color: '#38bdf8', marginBottom: 6 }}>
                  True Positive (TP)
                </div>
                <p className="card-desc" style={{ fontSize: '0.85rem' }}>
                  Actual Highway (1) correctly predicted as Highway (1). Hybrid VQC: <strong>320</strong> · SVM: <strong>373</strong>.
                </p>
              </div>
              <div style={{ padding: 14, borderRadius: 8, background: 'rgba(6,10,19,0.55)', border: '1px solid var(--border-subtle)' }}>
                <div className="mono" style={{ fontSize: '0.78rem', color: '#34d399', marginBottom: 6 }}>
                  True Negative (TN)
                </div>
                <p className="card-desc" style={{ fontSize: '0.85rem' }}>
                  Actual Forest (0) correctly predicted as Forest (0). Hybrid VQC: <strong>401</strong> · SVM: <strong>450</strong>.
                </p>
              </div>
              <div style={{ padding: 14, borderRadius: 8, background: 'rgba(6,10,19,0.55)', border: '1px solid var(--border-subtle)' }}>
                <div className="mono" style={{ fontSize: '0.78rem', color: '#fbbf24', marginBottom: 6 }}>
                  False Positive (FP)
                </div>
                <p className="card-desc" style={{ fontSize: '0.85rem' }}>
                  Actual Forest (0) misclassified as Highway (1). Hybrid VQC: <strong>49</strong> · SVM: <strong>0</strong>.
                </p>
              </div>
              <div style={{ padding: 14, borderRadius: 8, background: 'rgba(6,10,19,0.55)', border: '1px solid var(--border-subtle)' }}>
                <div className="mono" style={{ fontSize: '0.78rem', color: '#fbbf24', marginBottom: 6 }}>
                  False Negative (FN)
                </div>
                <p className="card-desc" style={{ fontSize: '0.85rem' }}>
                  Actual Highway (1) misclassified as Forest (0). Hybrid VQC: <strong>55</strong> · SVM: <strong>2</strong>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
