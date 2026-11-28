import React from 'react';
import { Cpu, GitCompare, Layers, Orbit, Radar, Trees } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { OVERVIEW_CARDS } from '../data/projectData';

const ICONS = {
  'remote-sensing': Radar,
  'binary-task': Trees,
  resnet18: Layers,
  pca: Cpu,
  vqc: Orbit,
  svm: GitCompare,
};

export default function OverviewSection() {
  return (
    <section id="overview" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="01 · Project Overview"
          title="Bridging Deep Feature Extraction and Variational Quantum Circuits"
          subtitle="High-resolution remote sensing imagery presents high input dimensionality that exceeds current quantum circuit width. This project investigates a disciplined hybrid pipeline that compresses ResNet18 embeddings into 8 quantum-ready features and evaluates the resulting VQC against a classical SVM."
        />

        <div className="grid-3">
          {OVERVIEW_CARDS.map((card) => {
            const Icon = ICONS[card.id] || Cpu;
            const isViolet = card.accent === 'violet';
            return (
              <article key={card.id} className="card card-interactive">
                <div className={`icon-box ${isViolet ? 'icon-box-violet' : ''}`}>
                  <Icon size={20} />
                </div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-desc">{card.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
