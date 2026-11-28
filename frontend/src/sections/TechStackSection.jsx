import React from 'react';
import { Package } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { TECH_STACK } from '../data/projectData';

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="08 · Technology Stack"
          title="Verified Implementation Libraries & Frameworks"
          subtitle="All technologies listed below were verified directly against requirements.txt and the project Python source modules."
        />

        <div className="grid-3">
          {TECH_STACK.map((tech) => (
            <div key={tech.name} className="card card-interactive">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Package size={16} color="#38bdf8" />
                  <span style={{ fontWeight: 700, fontSize: '1.05rem', fontFamily: 'Space Grotesk' }}>
                    {tech.name}
                  </span>
                </div>
                <span className="tag tag-neutral mono" style={{ fontSize: '0.72rem', padding: '3px 9px' }}>
                  v{tech.version}
                </span>
              </div>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-blue)', marginBottom: 8 }}>
                {tech.category}
              </div>
              <p className="card-desc" style={{ fontSize: '0.88rem' }}>{tech.purpose}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
