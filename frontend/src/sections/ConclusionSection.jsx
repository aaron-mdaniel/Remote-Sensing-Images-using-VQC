import React from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const SUMMARY_POINTS = [
  'Implemented a reproducible stratified dataset pipeline over 5,500 EuroSAT RGB images (Forest and Highway).',
  'Extracted 512-dimensional visual representations using a frozen ImageNet-pretrained ResNet18 backbone.',
  'Applied StandardScaler and PCA (512 → 8) fitted strictly on training data to prevent leakage across splits.',
  'Constructed and trained an 8-qubit, 2-layer Variational Quantum Classifier in PennyLane + PyTorch (87.39% test accuracy).',
  'Evaluated a classical SVM baseline on identical 8-D PCA features, observing superior test accuracy (99.76%) and macro F1 (99.76%).',
];

const FUTURE_DIRECTIONS = [
  'Investigating alternative quantum feature maps and data re-uploading strategies to improve non-linear expressivity.',
  'Evaluating deeper variational ansatzes and non-linear entanglement topologies (e.g., circular or all-to-all CNOT connectivity).',
  'Testing noise-aware simulation models and assessing execution behavior on physical NISQ quantum processors.',
  'Extending the binary formulation toward multi-class EuroSAT land-cover classification.',
];

export default function ConclusionSection() {
  return (
    <section id="conclusion" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="09 · Conclusion & Future Work"
          title="Summary of Findings and Prospective Research Directions"
          subtitle="Consolidating empirical observations from the ResNet18–PCA–VQC pipeline and outlining unimplemented directions for future study."
        />

        <div className="grid-2">
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: 16 }}>
              Project Summary
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {SUMMARY_POINTS.map((pt) => (
                <li key={pt} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span className="card-desc" style={{ fontSize: '0.92rem' }}>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card" style={{ borderColor: 'rgba(139, 92, 246, 0.28)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 className="card-title" style={{ marginBottom: 0 }}>
                Potential Future Directions
              </h3>
              <span className="tag tag-violet" style={{ fontSize: '0.72rem' }}>
                Proposed · Not Implemented
              </span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FUTURE_DIRECTIONS.map((pt) => (
                <li key={pt} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Compass size={17} color="#a78bfa" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span className="card-desc" style={{ fontSize: '0.92rem' }}>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
