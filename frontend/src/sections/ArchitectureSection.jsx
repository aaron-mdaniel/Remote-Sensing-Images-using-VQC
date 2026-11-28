import React, { useState } from 'react';
import { ArrowDown, ArrowRight, CheckCircle2, Cpu, FileCode2, GitBranch, Info, Orbit } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { ARCHITECTURE_NODES, PCA_EXPLAINED_VARIANCE } from '../data/projectData';

export default function ArchitectureSection() {
  const allNodes = [
    ...ARCHITECTURE_NODES.trunk,
    ...ARCHITECTURE_NODES.quantumBranch,
    ...ARCHITECTURE_NODES.classicalBranch,
  ];
  const [selectedId, setSelectedId] = useState('pca');
  const selectedNode = allNodes.find((n) => n.id === selectedId) || ARCHITECTURE_NODES.trunk[0];

  const isQuantumNode = ARCHITECTURE_NODES.quantumBranch.some((n) => n.id === selectedId);

  return (
    <section id="architecture" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="03 · System Architecture & Methodology"
          title="End-to-End Hybrid Quantum-Classical & SVM Pipeline"
          subtitle="Click any stage in the shared preprocessing trunk or either parallel classification branch to inspect exact tensor dimensions, transformations, and source module details."
        />

        <div className="arch-container">
          {/* Shared Trunk */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                Shared Feature Engineering Pipeline
              </span>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Click any node to inspect
              </span>
            </div>

            <div className="arch-trunk">
              {ARCHITECTURE_NODES.trunk.map((node, index) => {
                const isSelected = selectedId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`arch-node ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedId(node.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span className="arch-node-step">STAGE {node.step}</span>
                      {index < ARCHITECTURE_NODES.trunk.length - 1 && (
                        <ArrowRight size={14} color="#64748b" />
                      )}
                    </div>
                    <div className="arch-node-title">{node.title}</div>
                    <div className="arch-node-meta">{node.meta}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fork Indicator */}
          <div className="arch-fork-header">
            <GitBranch size={16} />
            <span>
              Identical 8-Dimensional PCA Features (X_train_pca, X_validation_pca, X_test_pca) routed to both branches
            </span>
            <ArrowDown size={16} />
          </div>

          {/* Parallel Branches */}
          <div className="arch-branches">
            {/* Branch A: Hybrid Quantum-Classical */}
            <div className="arch-branch-card quantum">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Orbit size={20} color="#a78bfa" />
                  <h3 className="card-title" style={{ marginBottom: 0 }}>
                    Branch A — Hybrid Quantum-Classical Classifier
                  </h3>
                </div>
                <span className="tag tag-violet" style={{ fontSize: '0.72rem' }}>
                  8-Qubit VQC
                </span>
              </div>

              <div className="arch-branch-steps">
                {ARCHITECTURE_NODES.quantumBranch.map((node) => {
                  const isSelected = selectedId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`arch-branch-node ${isSelected ? 'selected-violet' : ''}`}
                      onClick={() => setSelectedId(node.id)}
                    >
                      <div>
                        <div className="mono" style={{ fontSize: '0.72rem', color: '#a78bfa' }}>
                          {node.step} · {node.title}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                          {node.meta}
                        </div>
                      </div>
                      <ArrowRight size={15} color="#a78bfa" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Branch B: Classical SVM Baseline */}
            <div className="arch-branch-card classical">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Cpu size={20} color="#38bdf8" />
                  <h3 className="card-title" style={{ marginBottom: 0 }}>
                    Branch B — Classical Baseline (SVM)
                  </h3>
                </div>
                <span className="tag" style={{ fontSize: '0.72rem' }}>
                  Scikit-learn SVC
                </span>
              </div>

              <div className="arch-branch-steps">
                {ARCHITECTURE_NODES.classicalBranch.map((node) => {
                  const isSelected = selectedId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`arch-branch-node ${isSelected ? 'selected' : ''}`}
                      onClick={() => setSelectedId(node.id)}
                    >
                      <div>
                        <div className="mono" style={{ fontSize: '0.72rem', color: '#38bdf8' }}>
                          {node.step} · {node.title}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                          {node.meta}
                        </div>
                      </div>
                      <ArrowRight size={15} color="#38bdf8" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Component Inspector */}
          <div
            className="inspector-panel"
            style={{
              borderColor: isQuantumNode ? 'var(--border-violet)' : 'var(--border-accent)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Info size={18} color={isQuantumNode ? '#a78bfa' : '#38bdf8'} />
                <span className="mono" style={{ fontSize: '0.78rem', color: isQuantumNode ? '#a78bfa' : '#38bdf8' }}>
                  COMPONENT INSPECTOR · STEP {selectedNode.step}
                </span>
              </div>
              <span className="tag tag-neutral" style={{ fontSize: '0.74rem' }}>
                <FileCode2 size={13} />
                {selectedNode.sourceFile}
              </span>
            </div>

            <h3 className="card-title" style={{ fontSize: '1.2rem' }}>{selectedNode.title}</h3>
            <p className="card-desc" style={{ marginBottom: 16 }}>{selectedNode.detail}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {selectedNode.specs.map((spec) => (
                <span key={spec} className="tag tag-neutral mono" style={{ fontSize: '0.76rem' }}>
                  <CheckCircle2 size={13} color="#10b981" />
                  {spec}
                </span>
              ))}
            </div>

            {selectedNode.id === 'pca' && (
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
                <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                  Explained Variance Ratio per Principal Component (from saved pca_model.joblib · Total: 46.36%):
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: 8 }}>
                  {PCA_EXPLAINED_VARIANCE.map((item) => (
                    <div
                      key={item.component}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 6,
                        background: 'rgba(6, 10, 19, 0.65)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-blue)' }}>
                        {item.component}
                      </div>
                      <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                        {item.ratio}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
