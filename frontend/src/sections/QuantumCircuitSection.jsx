import React, { useState } from 'react';
import { Cpu, Layers, Orbit } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { QUANTUM_CONFIG } from '../data/projectData';

const CIRCUIT_STAGES = [
  {
    id: 'encoding',
    label: '1. Input Angle Encoding',
    color: '#38bdf8',
    summary:
      'Each 8-D PCA feature xᵢ is compressed via θᵢ = π · tanh(xᵢ / 3.0) into (-π, π) and mapped onto qubit i using qml.RY(θᵢ, wires=i).',
  },
  {
    id: 'rotations',
    label: '2. Trainable RY & RZ Rotations',
    color: '#a78bfa',
    summary:
      'Across 2 variational layers, each qubit receives two trainable single-qubit rotations: RY(w[layer, i, 0]) and RZ(w[layer, i, 1]), contributing 2 × 8 × 2 = 32 variational parameters.',
  },
  {
    id: 'entanglement',
    label: '3. Linear CNOT Entanglement',
    color: '#c084fc',
    summary:
      'Neighboring qubits are entangled sequentially via CNOT gates on pairs [0,1], [1,2], ..., [6,7] in each layer, enabling cross-feature quantum correlations across the 8-qubit register.',
  },
  {
    id: 'measurement',
    label: '4. Pauli-Z Measurement & Head',
    color: '#34d399',
    summary:
      'Each wire outputs an expectation value ⟨Zᵢ⟩ ∈ [-1, 1] via qml.expval(qml.PauliZ(i)). A classical nn.Linear(8, 2) layer maps these 8 values to Forest (0) and Highway (1) logits.',
  },
];

export default function QuantumCircuitSection() {
  const [activeStage, setActiveStage] = useState('encoding');
  const stageInfo = CIRCUIT_STAGES.find((s) => s.id === activeStage) || CIRCUIT_STAGES[0];
  const qubits = [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <section id="quantum-circuit" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="04 · Quantum Circuit Architecture"
          title="Eight-Qubit Variational Quantum Classifier (VQC)"
          subtitle="Implemented in PennyLane using the default.qubit statevector simulator integrated with PyTorch autograd via qml.qnn.TorchLayer. All quantum execution was performed on a classical CPU/GPU simulator rather than physical quantum hardware."
        />

        {/* Interactive Circuit Schematic */}
        <div className="card" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Orbit size={18} color="#a78bfa" />
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                8-Qubit · 2-Layer Quantum Circuit Diagram
              </h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CIRCUIT_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(stage.id)}
                  className="tag mono"
                  style={{
                    fontSize: '0.73rem',
                    background:
                      activeStage === stage.id
                        ? 'rgba(139, 92, 246, 0.22)'
                        : 'rgba(148, 163, 184, 0.08)',
                    borderColor:
                      activeStage === stage.id ? stage.color : 'var(--border-subtle)',
                    color: activeStage === stage.id ? '#f1f5f9' : 'var(--text-secondary)',
                  }}
                >
                  {stage.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable SVG Circuit */}
          <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
            <svg
              viewBox="0 0 960 350"
              style={{
                minWidth: 780,
                width: '100%',
                height: 'auto',
                background: 'rgba(6, 10, 19, 0.78)',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
              }}
              role="img"
              aria-label="8-qubit 2-layer Variational Quantum Circuit diagram with RY encoding, RY/RZ rotations, linear CNOT entanglement, and Pauli-Z measurements"
            >
              {/* Layer Group Backdrops */}
              <rect
                x="78"
                y="18"
                width="96"
                height="314"
                rx="8"
                fill={activeStage === 'encoding' ? 'rgba(56,189,248,0.09)' : 'rgba(56,189,248,0.03)'}
                stroke={activeStage === 'encoding' ? '#38bdf8' : 'rgba(56,189,248,0.22)'}
                strokeDasharray="4 3"
              />
              <text x="126" y="34" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono">
                ANGLE ENCODE
              </text>

              {/* Layer 1 Backdrop */}
              <rect
                x="194"
                y="18"
                width="290"
                height="314"
                rx="8"
                fill={
                  activeStage === 'rotations' || activeStage === 'entanglement'
                    ? 'rgba(139,92,246,0.08)'
                    : 'rgba(139,92,246,0.02)'
                }
                stroke={
                  activeStage === 'rotations' || activeStage === 'entanglement'
                    ? '#8b5cf6'
                    : 'rgba(139,92,246,0.22)'
                }
                strokeDasharray="4 3"
              />
              <text x="339" y="34" textAnchor="middle" fill="#a78bfa" fontSize="10" fontFamily="JetBrains Mono">
                VARIATIONAL LAYER 1
              </text>

              {/* Layer 2 Backdrop */}
              <rect
                x="504"
                y="18"
                width="290"
                height="314"
                rx="8"
                fill={
                  activeStage === 'rotations' || activeStage === 'entanglement'
                    ? 'rgba(139,92,246,0.08)'
                    : 'rgba(139,92,246,0.02)'
                }
                stroke={
                  activeStage === 'rotations' || activeStage === 'entanglement'
                    ? '#8b5cf6'
                    : 'rgba(139,92,246,0.22)'
                }
                strokeDasharray="4 3"
              />
              <text x="649" y="34" textAnchor="middle" fill="#a78bfa" fontSize="10" fontFamily="JetBrains Mono">
                VARIATIONAL LAYER 2
              </text>

              {/* Measurement Backdrop */}
              <rect
                x="814"
                y="18"
                width="126"
                height="314"
                rx="8"
                fill={activeStage === 'measurement' ? 'rgba(16,185,129,0.09)' : 'rgba(16,185,129,0.03)'}
                stroke={activeStage === 'measurement' ? '#34d399' : 'rgba(16,185,129,0.22)'}
                strokeDasharray="4 3"
              />
              <text x="877" y="34" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono">
                MEASURE & HEAD
              </text>

              {/* Qubit Wires & Gates */}
              {qubits.map((q) => {
                const y = 60 + q * 36;
                return (
                  <g key={q}>
                    {/* Wire Label */}
                    <text x="20" y={y + 4} fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">
                      q{q} |0⟩
                    </text>

                    {/* Horizontal Wire */}
                    <line x1="68" y1={y} x2="875" y2={y} stroke="rgba(148,163,184,0.35)" strokeWidth="1.4" />

                    {/* Encoding RY */}
                    <rect
                      x="92"
                      y={y - 12}
                      width="68"
                      height="24"
                      rx="4"
                      fill="#0f233c"
                      stroke="#38bdf8"
                      strokeWidth={activeStage === 'encoding' ? '1.8' : '1.1'}
                    />
                    <text x="126" y={y + 4} textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="JetBrains Mono">
                      RY(θ{q})
                    </text>

                    {/* Layer 1 RY & RZ */}
                    <rect
                      x="208"
                      y={y - 12}
                      width="52"
                      height="24"
                      rx="4"
                      fill="#1e1538"
                      stroke="#a78bfa"
                      strokeWidth={activeStage === 'rotations' ? '1.8' : '1.1'}
                    />
                    <text x="234" y={y + 4} textAnchor="middle" fill="#ede9fe" fontSize="9.5" fontFamily="JetBrains Mono">
                      RY(w)
                    </text>

                    <rect
                      x="270"
                      y={y - 12}
                      width="52"
                      height="24"
                      rx="4"
                      fill="#1e1538"
                      stroke="#a78bfa"
                      strokeWidth={activeStage === 'rotations' ? '1.8' : '1.1'}
                    />
                    <text x="296" y={y + 4} textAnchor="middle" fill="#ede9fe" fontSize="9.5" fontFamily="JetBrains Mono">
                      RZ(w)
                    </text>

                    {/* Layer 2 RY & RZ */}
                    <rect
                      x="518"
                      y={y - 12}
                      width="52"
                      height="24"
                      rx="4"
                      fill="#1e1538"
                      stroke="#a78bfa"
                      strokeWidth={activeStage === 'rotations' ? '1.8' : '1.1'}
                    />
                    <text x="544" y={y + 4} textAnchor="middle" fill="#ede9fe" fontSize="9.5" fontFamily="JetBrains Mono">
                      RY(w)
                    </text>

                    <rect
                      x="580"
                      y={y - 12}
                      width="52"
                      height="24"
                      rx="4"
                      fill="#1e1538"
                      stroke="#a78bfa"
                      strokeWidth={activeStage === 'rotations' ? '1.8' : '1.1'}
                    />
                    <text x="606" y={y + 4} textAnchor="middle" fill="#ede9fe" fontSize="9.5" fontFamily="JetBrains Mono">
                      RZ(w)
                    </text>

                    {/* Pauli-Z Measurement */}
                    <rect
                      x="826"
                      y={y - 12}
                      width="52"
                      height="24"
                      rx="4"
                      fill="#092920"
                      stroke="#34d399"
                      strokeWidth={activeStage === 'measurement' ? '1.8' : '1.1'}
                    />
                    <text x="852" y={y + 4} textAnchor="middle" fill="#d1fae5" fontSize="10" fontFamily="JetBrains Mono">
                      ⟨Z{q}⟩
                    </text>
                  </g>
                );
              })}

              {/* Linear CNOT Entanglement Layer 1 & Layer 2 */}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const y1 = 60 + i * 36;
                const y2 = 60 + (i + 1) * 36;
                const x1 = 342 + i * 20;
                const x2 = 652 + i * 20;
                const strokeW = activeStage === 'entanglement' ? 2 : 1.3;
                return (
                  <g key={`cnot-${i}`}>
                    {/* Layer 1 CNOT */}
                    <line x1={x1} y1={y1} x2={x1} y2={y2} stroke="#c084fc" strokeWidth={strokeW} />
                    <circle cx={x1} cy={y1} r="4" fill="#c084fc" />
                    <circle cx={x1} cy={y2} r="7" fill="none" stroke="#c084fc" strokeWidth={strokeW} />
                    <line x1={x1 - 5} y1={y2} x2={x1 + 5} y2={y2} stroke="#c084fc" strokeWidth={strokeW} />
                    <line x1={x1} y1={y2 - 5} x2={x1} y2={y2 + 5} stroke="#c084fc" strokeWidth={strokeW} />

                    {/* Layer 2 CNOT */}
                    <line x1={x2} y1={y1} x2={x2} y2={y2} stroke="#c084fc" strokeWidth={strokeW} />
                    <circle cx={x2} cy={y1} r="4" fill="#c084fc" />
                    <circle cx={x2} cy={y2} r="7" fill="none" stroke="#c084fc" strokeWidth={strokeW} />
                    <line x1={x2 - 5} y1={y2} x2={x2 + 5} y2={y2} stroke="#c084fc" strokeWidth={strokeW} />
                    <line x1={x2} y1={y2 - 5} x2={x2} y2={y2 + 5} stroke="#c084fc" strokeWidth={strokeW} />
                  </g>
                );
              })}

              {/* Linear Classification Head Bar */}
              <rect x="886" y="50" width="42" height="268" rx="6" fill="rgba(16,185,129,0.14)" stroke="#34d399" />
              <text
                x="907"
                y="184"
                textAnchor="middle"
                fill="#ecfdf5"
                fontSize="10"
                fontFamily="JetBrains Mono"
                transform="rotate(-90 907 184)"
              >
                Linear(8 → 2)
              </text>
            </svg>
          </div>

          <div
            style={{
              marginTop: 16,
              padding: '14px 16px',
              borderRadius: 8,
              background: 'rgba(6, 10, 19, 0.65)',
              borderLeft: `3px solid ${stageInfo.color}`,
            }}
          >
            <div className="mono" style={{ fontSize: '0.8rem', color: stageInfo.color, marginBottom: 4 }}>
              {stageInfo.label}
            </div>
            <p className="card-desc" style={{ fontSize: '0.92rem' }}>{stageInfo.summary}</p>
          </div>
        </div>

        {/* Technical Explanation + Configuration Table */}
        <div className="grid-2">
          <div className="card">
            <div className="icon-box icon-box-violet">
              <Layers size={20} />
            </div>
            <h3 className="card-title">How the Quantum Classifier Processes Features</h3>
            <p className="card-desc" style={{ marginBottom: 12 }}>
              Each 8-dimensional PCA feature vector is mapped smoothly into rotation angles using{' '}
              <code className="mono" style={{ color: 'var(--accent-blue)' }}>π · tanh(x / 3.0)</code> and
              encoded into 8 qubits initialized in the <code className="mono">|0⟩⊗8</code> state via{' '}
              <code className="mono">RY</code> gates.
            </p>
            <p className="card-desc" style={{ marginBottom: 12 }}>
              Two parameterized variational blocks then alternate single-qubit <code className="mono">RY</code> and{' '}
              <code className="mono">RZ</code> rotations with a linear nearest-neighbor <code className="mono">CNOT</code>{' '}
              chain (<code className="mono">wires=[i, i+1]</code>). Finally, eight Pauli-Z expectation values are
              passed to a classical linear layer (<code className="mono">nn.Linear(8, 2)</code>) trained jointly with
              Cross-Entropy Loss.
            </p>
            <div className="tag tag-neutral" style={{ fontSize: '0.76rem' }}>
              <Cpu size={13} />
              Simulated classically on PennyLane default.qubit (backprop), not physical QPU hardware
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Implementation Parameter</th>
                  <th>Verified Configuration</th>
                </tr>
              </thead>
              <tbody>
                {QUANTUM_CONFIG.map((row) => (
                  <tr key={row.parameter}>
                    <td style={{ fontWeight: 500 }}>{row.parameter}</td>
                    <td className="mono" style={{ color: 'var(--accent-blue)' }}>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
