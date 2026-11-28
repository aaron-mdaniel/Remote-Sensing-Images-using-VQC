import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { AlertCircle, CheckCircle2, Scale } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const ERROR_COMPARISON_DATA = [
  {
    category: 'Correct Classifications',
    'Hybrid Quantum-Classical': 721,
    SVM: 823,
  },
  {
    category: 'Total Misclassifications',
    'Hybrid Quantum-Classical': 104,
    SVM: 2,
  },
];

function ErrorTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div
      style={{
        background: '#0b1120',
        border: '1px solid rgba(56, 189, 248, 0.35)',
        borderRadius: '8px',
        padding: '10px 14px',
        fontSize: '0.85rem',
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ color: entry.color, fontFamily: 'JetBrains Mono' }}>
          {entry.name}: {entry.value} / 825 images
        </div>
      ))}
    </div>
  );
}

export default function DiscussionSection() {
  return (
    <section id="discussion" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="07 · Performance Comparison & Discussion"
          title="Objective Interpretation of Classical vs. Hybrid Quantum Results"
          subtitle="Evaluating both models on the identical 8-dimensional PCA representation isolates classifier behavior from upstream deep feature quality."
        />

        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <CheckCircle2 size={20} color="#38bdf8" />
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Why the Classical SVM Achieves 99.76% Accuracy
              </h3>
            </div>
            <p className="card-desc" style={{ marginBottom: 12 }}>
              Pretrained ResNet18 maps Forest and Highway images into highly structured semantic embeddings. Even after
              PCA compression from 512 to 8 dimensions (retaining 46.36% total variance), the two classes remain well
              separated in Euclidean space.
            </p>
            <p className="card-desc">
              With <code className="mono">StandardScaler</code> and 3-fold <code className="mono">GridSearchCV</code>{' '}
              over linear and RBF kernels, the SVM finds a near-optimal decision boundary, yielding only 2 errors out
              of 825 held-out test samples (0 Forest errors, 2 Highway errors).
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Scale size={20} color="#a78bfa" />
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Hybrid VQC Behavior & Practical Challenges
              </h3>
            </div>
            <p className="card-desc" style={{ marginBottom: 12 }}>
              The 8-qubit VQC successfully demonstrates end-to-end differentiable quantum-classical training using only{' '}
              <strong>50 trainable parameters</strong> (32 variational rotation angles + 18 linear head weights),
              reaching 87.39% accuracy (721 / 825 correct).
            </p>
            <p className="card-desc">
              The 12.37 percentage-point gap relative to SVM illustrates practical challenges of shallow variational
              circuits: limited expressivity of 2 layers with linear CNOT entanglement, nonlinear{' '}
              <code className="mono">π·tanh(x/3)</code> angle compression, and slower gradient-based convergence in
              20 epochs compared to convex SVM optimization.
            </p>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <h3 className="card-title">Prediction Outcomes Across 825 Held-Out Test Images</h3>
            <p className="card-desc" style={{ marginBottom: 16 }}>
              Both classifiers evaluated on the exact same 8-D PCA test vectors (X_test_pca.npy).
            </p>
            <div className="chart-box" style={{ height: 270 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ERROR_COMPARISON_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="category" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip content={<ErrorTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Hybrid Quantum-Classical" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={44} />
                  <Bar dataKey="SVM" fill="#38bdf8" radius={[4, 4, 0, 0]} barSize={44} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderColor: 'rgba(139, 92, 246, 0.28)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <AlertCircle size={20} color="#a78bfa" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>
                  Scientific Integrity & Scope Note
                </h3>
              </div>
              <p className="card-desc" style={{ marginBottom: 14 }}>
                This experiment does <strong>not</strong> claim quantum advantage or superiority over classical machine
                learning. On low-dimensional classical embeddings derived from a deep CNN, a classical kernel method
                like SVM outperforms a shallow simulated VQC in both accuracy and training efficiency.
              </p>
              <p className="card-desc">
                Instead, the study establishes a reproducible baseline and empirical benchmark for integrating
                pretrained deep visual extractors with parameterized quantum circuits under controlled feature parity.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
              <span className="tag tag-neutral mono">Same 8-D PCA Input</span>
              <span className="tag tag-neutral mono">Simulated default.qubit</span>
              <span className="tag tag-violet mono">50 Trainable Params (VQC)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
