import React from 'react';
import { ArrowRight, BarChart3, Cpu, Orbit, Satellite } from 'lucide-react';
import { PROJECT_META } from '../data/projectData';

export default function HeroSection() {
  return (
    <header id="top" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div>
          <div className="hero-tags">
            <span className="tag">
              <Orbit size={14} />
              Quantum Machine Learning
            </span>
            <span className="tag tag-violet">
              <Satellite size={14} />
              Remote Sensing · EuroSAT
            </span>
            <span className="tag tag-neutral">{PROJECT_META.program}</span>
          </div>

          <h1 className="hero-title">{PROJECT_META.title}</h1>
          <p className="hero-subtitle">{PROJECT_META.subtitle}</p>
          <p className="hero-desc">{PROJECT_META.description}</p>

          <div className="hero-authors">
            <span className="hero-author-label">Project Members</span>
            <div className="hero-author-names">
              <span>{PROJECT_META.authors[0]}</span>
              <span style={{ color: 'var(--text-muted)' }}>·</span>
              <span>{PROJECT_META.authors[1]}</span>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#architecture" className="btn btn-primary">
              Explore Methodology
              <ArrowRight size={17} />
            </a>
            <a href="#results" className="btn btn-secondary">
              <BarChart3 size={17} />
              View Experimental Results
            </a>
          </div>
        </div>

        <aside className="hero-visual-card" aria-label="Research Snapshot">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>
              <Cpu size={14} />
              Pipeline Snapshot
            </span>
            <span className="tag tag-emerald" style={{ fontSize: '0.72rem', padding: '3px 10px' }}>
              Seed 42 · Reproducible
            </span>
          </div>

          {/* Subtle scientific orbital & qubit pipeline SVG illustration */}
          <svg
            viewBox="0 0 360 150"
            width="100%"
            height="auto"
            role="img"
            aria-label="Schematic representation of EuroSAT satellite scanning into 8-qubit VQC"
            style={{
              background: 'rgba(6, 10, 19, 0.72)',
              borderRadius: '10px',
              border: '1px solid rgba(148, 163, 184, 0.14)',
              padding: '8px',
            }}
          >
            <defs>
              <linearGradient id="wireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            {/* Satellite grid tile */}
            <rect x="14" y="24" width="66" height="66" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
            <line x1="36" y1="24" x2="36" y2="90" stroke="rgba(56,189,248,0.22)" />
            <line x1="58" y1="24" x2="58" y2="90" stroke="rgba(56,189,248,0.22)" />
            <line x1="14" y1="46" x2="80" y2="46" stroke="rgba(56,189,248,0.22)" />
            <line x1="14" y1="68" x2="80" y2="68" stroke="rgba(56,189,248,0.22)" />
            <path d="M18 78 L42 54 L58 64 L76 34" fill="none" stroke="#10b981" strokeWidth="1.8" />
            <text x="47" y="108" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">
              EuroSAT 224²
            </text>

            {/* Arrow 1 */}
            <path d="M88 57 L114 57" stroke="#64748b" strokeWidth="1.4" strokeDasharray="3 2" />

            {/* ResNet18 + PCA box */}
            <rect x="118" y="26" width="84" height="62" rx="6" fill="#131c31" stroke="#64748b" strokeWidth="1.1" />
            <text x="160" y="48" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="600" fontFamily="Space Grotesk">
              ResNet18
            </text>
            <text x="160" y="62" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontFamily="JetBrains Mono">
              512 → PCA(8)
            </text>
            <text x="160" y="76" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">
              StandardScaler
            </text>

            {/* Fork arrows */}
            <path d="M204 46 L232 36" stroke="#8b5cf6" strokeWidth="1.4" />
            <path d="M204 68 L232 92" stroke="#38bdf8" strokeWidth="1.4" />

            {/* VQC box */}
            <rect x="235" y="14" width="112" height="44" rx="6" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" strokeWidth="1.2" />
            <text x="291" y="33" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk">
              8-Qubit VQC
            </text>
            <text x="291" y="47" textAnchor="middle" fill="#a78bfa" fontSize="8.5" fontFamily="JetBrains Mono">
              Acc: 87.39%
            </text>

            {/* SVM box */}
            <rect x="235" y="72" width="112" height="44" rx="6" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="291" y="91" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk">
              SVM Baseline
            </text>
            <text x="291" y="105" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontFamily="JetBrains Mono">
              Acc: 99.76%
            </text>

            <text x="180" y="138" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="JetBrains Mono">
              Shared 8-D PCA Representation · Held-Out Test n = 825
            </text>
          </svg>

          <div className="hero-stat-grid">
            <div className="hero-stat">
              <div className="hero-stat-value">5,500</div>
              <div className="hero-stat-label">EuroSAT RGB Images</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">512 → 8</div>
              <div className="hero-stat-label">ResNet18 + PCA Features</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value" style={{ color: 'var(--accent-violet-soft)' }}>
                87.39%
              </div>
              <div className="hero-stat-label">Hybrid VQC Test Acc</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value" style={{ color: 'var(--accent-blue)' }}>
                99.76%
              </div>
              <div className="hero-stat-label">SVM Test Accuracy</div>
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}
