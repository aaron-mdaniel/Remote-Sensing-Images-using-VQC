import React, { useEffect, useState } from 'react';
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
import { Award, BarChart2, FileSpreadsheet, Image as ImageIcon } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { DEFAULT_TEST_RESULTS } from '../data/projectData';

function parseComparisonCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 3) return null;
  const headers = lines[0].split(',');
  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(',');
    if (cols.length !== headers.length) continue;
    const obj = { model: cols[0] };
    for (let j = 1; j < headers.length; j += 1) {
      obj[headers[j]] = parseFloat(cols[j]);
    }
    rows.push(obj);
  }
  return rows.length === 2 ? rows : null;
}

function MetricTooltip({ active, payload, label }) {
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
      <div style={{ fontWeight: 600, marginBottom: 6, color: '#f1f5f9' }}>{label}</div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ color: entry.color, fontFamily: 'JetBrains Mono' }}>
          {entry.name}: {entry.value.toFixed(2)}%
        </div>
      ))}
    </div>
  );
}

export default function ResultsSection() {
  const [results, setResults] = useState(DEFAULT_TEST_RESULTS);
  const [viewMode, setViewMode] = useState('macro'); // 'macro' | 'weighted' | 'original'

  useEffect(() => {
    fetch('./assets/results/test_model_comparison.csv')
      .then((res) => (res.ok ? res.text() : null))
      .then((csvText) => {
        if (!csvText) return;
        const parsed = parseComparisonCsv(csvText);
        if (parsed) setResults(parsed);
      })
      .catch(() => {
        // Fallback to verified DEFAULT_TEST_RESULTS embedded from test_model_comparison.csv
      });
  }, []);

  const hybrid = results.find((r) => r.model === 'Hybrid Quantum-Classical') || DEFAULT_TEST_RESULTS[0];
  const svm = results.find((r) => r.model === 'SVM') || DEFAULT_TEST_RESULTS[1];

  const pct = (val) => `${(val * 100).toFixed(2)}%`;

  const macroChartData = [
    {
      metric: 'Accuracy',
      'Hybrid Quantum-Classical': +(hybrid.accuracy * 100).toFixed(2),
      SVM: +(svm.accuracy * 100).toFixed(2),
    },
    {
      metric: 'Macro Precision',
      'Hybrid Quantum-Classical': +(hybrid.precision_macro * 100).toFixed(2),
      SVM: +(svm.precision_macro * 100).toFixed(2),
    },
    {
      metric: 'Macro Recall',
      'Hybrid Quantum-Classical': +(hybrid.recall_macro * 100).toFixed(2),
      SVM: +(svm.recall_macro * 100).toFixed(2),
    },
    {
      metric: 'Macro F1-score',
      'Hybrid Quantum-Classical': +(hybrid.f1_macro * 100).toFixed(2),
      SVM: +(svm.f1_macro * 100).toFixed(2),
    },
  ];

  const weightedChartData = [
    {
      metric: 'Accuracy',
      'Hybrid Quantum-Classical': +(hybrid.accuracy * 100).toFixed(2),
      SVM: +(svm.accuracy * 100).toFixed(2),
    },
    {
      metric: 'Weighted Precision',
      'Hybrid Quantum-Classical': +(hybrid.precision_weighted * 100).toFixed(2),
      SVM: +(svm.precision_weighted * 100).toFixed(2),
    },
    {
      metric: 'Weighted Recall',
      'Hybrid Quantum-Classical': +(hybrid.recall_weighted * 100).toFixed(2),
      SVM: +(svm.recall_weighted * 100).toFixed(2),
    },
    {
      metric: 'Weighted F1-score',
      'Hybrid Quantum-Classical': +(hybrid.f1_weighted * 100).toFixed(2),
      SVM: +(svm.f1_weighted * 100).toFixed(2),
    },
  ];

  const metricCards = [
    { label: 'Held-Out Test Accuracy', h: pct(hybrid.accuracy), s: pct(svm.accuracy) },
    { label: 'Macro Precision', h: pct(hybrid.precision_macro), s: pct(svm.precision_macro) },
    { label: 'Macro Recall', h: pct(hybrid.recall_macro), s: pct(svm.recall_macro) },
    { label: 'Macro F1-score', h: pct(hybrid.f1_macro), s: pct(svm.f1_macro) },
  ];

  return (
    <section id="results" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="05 · Held-Out Test Results"
          title="Empirical Test Set Evaluation (n = 825 Images)"
          subtitle="All metrics below are loaded directly from results/test_model_comparison.csv, computed on the untouched 825-image EuroSAT test split (450 Forest, 375 Highway)."
        />

        {/* Metric Comparison Cards */}
        <div className="grid-4" style={{ marginBottom: 28 }}>
          {metricCards.map((item) => (
            <div key={item.label} className="card">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                {item.label}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                <span style={{ fontSize: '0.78rem', color: '#a78bfa' }}>Hybrid VQC</span>
                <span className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#a78bfa' }}>
                  {item.h}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.78rem', color: '#38bdf8' }}>SVM Baseline</span>
                <span className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#38bdf8' }}>
                  {item.s}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Chart + Original Figure Switcher */}
        <div className="card" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <BarChart2 size={18} color="#38bdf8" />
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Held-Out Test Performance Comparison
              </h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="tag"
                style={{
                  background: viewMode === 'macro' ? 'rgba(56,189,248,0.2)' : 'transparent',
                  borderColor: viewMode === 'macro' ? '#38bdf8' : 'var(--border-subtle)',
                  color: viewMode === 'macro' ? '#f1f5f9' : 'var(--text-secondary)',
                }}
                onClick={() => setViewMode('macro')}
              >
                Macro Metrics (Interactive)
              </button>
              <button
                type="button"
                className="tag"
                style={{
                  background: viewMode === 'weighted' ? 'rgba(56,189,248,0.2)' : 'transparent',
                  borderColor: viewMode === 'weighted' ? '#38bdf8' : 'var(--border-subtle)',
                  color: viewMode === 'weighted' ? '#f1f5f9' : 'var(--text-secondary)',
                }}
                onClick={() => setViewMode('weighted')}
              >
                Weighted Metrics (Interactive)
              </button>
              <button
                type="button"
                className="tag"
                style={{
                  background: viewMode === 'original' ? 'rgba(56,189,248,0.2)' : 'transparent',
                  borderColor: viewMode === 'original' ? '#38bdf8' : 'var(--border-subtle)',
                  color: viewMode === 'original' ? '#f1f5f9' : 'var(--text-secondary)',
                }}
                onClick={() => setViewMode('original')}
              >
                <ImageIcon size={13} />
                Matplotlib Output Plot
              </button>
            </div>
          </div>

          {viewMode === 'original' ? (
            <div style={{ maxWidth: 820, margin: '0 auto' }}>
              <div className="cm-image-box">
                <img
                  src="./assets/results/performance_comparison.png"
                  alt="Original Matplotlib performance comparison chart from results/performance_comparison.png"
                />
              </div>
              <p className="card-desc" style={{ fontSize: '0.82rem', marginTop: 10, textAlign: 'center' }}>
                Original artifact: results/performance_comparison.png generated by plot_comparison.py
              </p>
            </div>
          ) : (
            <div className="chart-box" style={{ height: 340 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={viewMode === 'macro' ? macroChartData : weightedChartData}
                  margin={{ top: 16, right: 20, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="metric" stroke="#94a3b8" fontSize={12} />
                  <YAxis domain={[75, 102]} stroke="#94a3b8" fontSize={12} unit="%" />
                  <Tooltip content={<MetricTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '13px' }} />
                  <Bar
                    dataKey="Hybrid Quantum-Classical"
                    fill="#8b5cf6"
                    radius={[5, 5, 0, 0]}
                    barSize={42}
                  />
                  <Bar
                    dataKey="SVM"
                    fill="#38bdf8"
                    radius={[5, 5, 0, 0]}
                    barSize={42}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Full Comparison Table */}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Held-Out Test Metric</th>
                <th>Hybrid Quantum-Classical</th>
                <th>SVM</th>
                <th>Absolute Difference (SVM − VQC)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>Accuracy</td>
                <td className="mono" style={{ color: '#a78bfa' }}>{pct(hybrid.accuracy)}</td>
                <td className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>{pct(svm.accuracy)}</td>
                <td className="mono">+{((svm.accuracy - hybrid.accuracy) * 100).toFixed(2)} pp</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Macro Precision</td>
                <td className="mono" style={{ color: '#a78bfa' }}>{pct(hybrid.precision_macro)}</td>
                <td className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>{pct(svm.precision_macro)}</td>
                <td className="mono">+{((svm.precision_macro - hybrid.precision_macro) * 100).toFixed(2)} pp</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Macro Recall</td>
                <td className="mono" style={{ color: '#a78bfa' }}>{pct(hybrid.recall_macro)}</td>
                <td className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>{pct(svm.recall_macro)}</td>
                <td className="mono">+{((svm.recall_macro - hybrid.recall_macro) * 100).toFixed(2)} pp</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Macro F1-score</td>
                <td className="mono" style={{ color: '#a78bfa' }}>{pct(hybrid.f1_macro)}</td>
                <td className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>{pct(svm.f1_macro)}</td>
                <td className="mono">+{((svm.f1_macro - hybrid.f1_macro) * 100).toFixed(2)} pp</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Weighted F1-score</td>
                <td className="mono" style={{ color: '#a78bfa' }}>{pct(hybrid.f1_weighted)}</td>
                <td className="mono" style={{ color: '#38bdf8', fontWeight: 600 }}>{pct(svm.f1_weighted)}</td>
                <td className="mono">+{((svm.f1_weighted - hybrid.f1_weighted) * 100).toFixed(2)} pp</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14, alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <FileSpreadsheet size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Source: results/test_model_comparison.csv · Evaluated on 825 held-out test images
          </span>
          <span className="tag tag-neutral" style={{ fontSize: '0.75rem' }}>
            <Award size={13} color="#38bdf8" />
            pp = percentage points
          </span>
        </div>
      </div>
    </section>
  );
}
