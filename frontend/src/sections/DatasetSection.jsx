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
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Database, Image as ImageIcon } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { DATASET_SUMMARY } from '../data/projectData';

function CustomTooltip({ active, payload, label }) {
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
      <div style={{ fontWeight: 600, marginBottom: 6, color: '#f1f5f9' }}>{label || payload[0].name}</div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ color: entry.color || '#38bdf8', fontFamily: 'JetBrains Mono' }}>
          {entry.name}: {entry.value.toLocaleString()} images
        </div>
      ))}
    </div>
  );
}

export default function DatasetSection() {
  return (
    <section id="dataset" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="02 · Dataset Overview"
          title="EuroSAT Binary Dataset & Stratified Partitioning"
          subtitle="Verified directly from data/binary_dataset/metadata.json and the train, validation, and test CSV manifests. All 5,500 RGB images are stratified by class using random_state = 42."
        />

        {/* Summary KPI Strip */}
        <div className="grid-3" style={{ marginBottom: 28 }}>
          <div className="card">
            <div className="section-eyebrow" style={{ marginBottom: 6 }}>Forest (Class 0)</div>
            <div className="mono" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#34d399' }}>
              3,000 <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 400 }}>(54.55%)</span>
            </div>
            <p className="card-desc" style={{ marginTop: 6 }}>
              Dense canopy and woodland satellite patches from EuroSAT.
            </p>
          </div>
          <div className="card">
            <div className="section-eyebrow" style={{ marginBottom: 6 }}>Highway (Class 1)</div>
            <div className="mono" style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent-blue)' }}>
              2,500 <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 400 }}>(45.45%)</span>
            </div>
            <p className="card-desc" style={{ marginTop: 6 }}>
              Multi-lane roadway and corridor imagery from EuroSAT.
            </p>
          </div>
          <div className="card">
            <div className="section-eyebrow" style={{ marginBottom: 6 }}>Total Verified Images</div>
            <div className="mono" style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              5,500 <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 400 }}>(70 / 15 / 15)</span>
            </div>
            <p className="card-desc" style={{ marginTop: 6 }}>
              Stratified split ensuring consistent class proportions across all partitions.
            </p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid-2" style={{ marginBottom: 28 }}>
          <div className="card">
            <h3 className="card-title">Training / Validation / Testing Split</h3>
            <p className="card-desc" style={{ marginBottom: 16 }}>
              Exact image counts per partition from train.csv, validation.csv, and test.csv.
            </p>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DATASET_SUMMARY.partitions} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="partition" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="forest" name="Forest (0)" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="highway" name="Highway (1)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">Overall Class Distribution (n = 5,500)</h3>
            <p className="card-desc" style={{ marginBottom: 16 }}>
              Binary class balance across the complete dataset prior to feature extraction.
            </p>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DATASET_SUMMARY.classes}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={62}
                    outerRadius={100}
                    paddingAngle={4}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                  >
                    {DATASET_SUMMARY.classes.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Partition Table */}
        <div className="table-wrap" style={{ marginBottom: 28 }}>
          <table>
            <thead>
              <tr>
                <th>Partition</th>
                <th>Split Ratio</th>
                <th>Forest (Class 0)</th>
                <th>Highway (Class 1)</th>
                <th>Total Images</th>
              </tr>
            </thead>
            <tbody>
              {DATASET_SUMMARY.partitions.map((row) => (
                <tr key={row.partition}>
                  <td style={{ fontWeight: 600 }}>{row.partition}</td>
                  <td className="mono">{row.ratio}</td>
                  <td className="mono">{row.forest.toLocaleString()}</td>
                  <td className="mono">{row.highway.toLocaleString()}</td>
                  <td className="mono" style={{ fontWeight: 600 }}>{row.total.toLocaleString()}</td>
                </tr>
              ))}
              <tr style={{ background: 'rgba(56, 189, 248, 0.05)' }}>
                <td style={{ fontWeight: 700 }}>Total</td>
                <td className="mono">100%</td>
                <td className="mono" style={{ fontWeight: 700 }}>3,000</td>
                <td className="mono" style={{ fontWeight: 700 }}>2,500</td>
                <td className="mono" style={{ fontWeight: 700 }}>5,500</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Visual Class Placeholders (since raw .jpg images are external to the code archive) */}
        <div className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ImageIcon size={18} color="#38bdf8" />
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Class Representation Placeholders
              </h3>
            </div>
            <span className="tag tag-neutral" style={{ fontSize: '0.75rem' }}>
              <Database size={13} />
              Raw EuroSAT .jpg files referenced via CSV manifests (not bundled in archive)
            </span>
          </div>

          <div className="grid-2">
            <div
              style={{
                padding: 18,
                borderRadius: 10,
                background: 'rgba(6, 10, 19, 0.7)',
                border: '1px dashed rgba(16, 185, 129, 0.4)',
                display: 'flex',
                gap: 16,
                alignItems: 'center',
              }}
            >
              <svg width="88" height="88" viewBox="0 0 88 88" aria-label="Visual placeholder for Forest class">
                <rect width="88" height="88" rx="8" fill="#091f1a" stroke="#10b981" strokeWidth="1.2" />
                <circle cx="26" cy="30" r="11" fill="#065f46" />
                <circle cx="52" cy="26" r="14" fill="#047857" />
                <circle cx="64" cy="48" r="12" fill="#059669" />
                <circle cx="34" cy="56" r="15" fill="#10b981" fillOpacity="0.65" />
                <text x="44" y="80" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontFamily="JetBrains Mono">
                  PLACEHOLDER
                </text>
              </svg>
              <div>
                <div className="tag tag-emerald" style={{ marginBottom: 8, fontSize: '0.72rem' }}>
                  Class 0 · Forest
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.96rem', marginBottom: 4 }}>
                  Visual Placeholder — EuroSAT Forest Tile
                </div>
                <p className="card-desc" style={{ fontSize: '0.84rem' }}>
                  3,000 samples (2,100 train / 450 val / 450 test). Converted to RGB and resized to 224×224 before ResNet18 extraction.
                </p>
              </div>
            </div>

            <div
              style={{
                padding: 18,
                borderRadius: 10,
                background: 'rgba(6, 10, 19, 0.7)',
                border: '1px dashed rgba(56, 189, 248, 0.4)',
                display: 'flex',
                gap: 16,
                alignItems: 'center',
              }}
            >
              <svg width="88" height="88" viewBox="0 0 88 88" aria-label="Visual placeholder for Highway class">
                <rect width="88" height="88" rx="8" fill="#0c192c" stroke="#38bdf8" strokeWidth="1.2" />
                <path d="M8 68 L78 14" stroke="#475569" strokeWidth="18" strokeLinecap="round" />
                <path d="M8 68 L78 14" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="5 4" />
                <text x="44" y="80" textAnchor="middle" fill="#bae6fd" fontSize="8" fontFamily="JetBrains Mono">
                  PLACEHOLDER
                </text>
              </svg>
              <div>
                <div className="tag" style={{ marginBottom: 8, fontSize: '0.72rem' }}>
                  Class 1 · Highway
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.96rem', marginBottom: 4 }}>
                  Visual Placeholder — EuroSAT Highway Tile
                </div>
                <p className="card-desc" style={{ fontSize: '0.84rem' }}>
                  2,500 samples (1,750 train / 375 val / 375 test). Converted to RGB and resized to 224×224 before ResNet18 extraction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
