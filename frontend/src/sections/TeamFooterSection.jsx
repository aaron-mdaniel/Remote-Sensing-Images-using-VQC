import React from 'react';
import { GraduationCap, Users } from 'lucide-react';
import { PROJECT_META } from '../data/projectData';

export default function TeamFooterSection() {
  return (
    <footer id="team" className="section" style={{ paddingTop: 72, paddingBottom: 48 }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: 32 }}>
          <div className="section-eyebrow">10 · Project Team</div>
          <h2 className="section-title">Research & Implementation Authors</h2>
        </div>

        <div className="grid-2" style={{ marginBottom: 40 }}>
          {PROJECT_META.authors.map((member) => (
            <div key={member} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div className="icon-box" style={{ marginBottom: 0, width: 48, height: 48 }}>
                <Users size={22} />
              </div>
              <div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '1.15rem', fontWeight: 700 }}>
                  {member}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                  {PROJECT_META.program}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            paddingTop: 24,
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <GraduationCap size={18} color="#38bdf8" />
            <span>
              <strong style={{ color: 'var(--text-secondary)' }}>{PROJECT_META.title}</strong> —{' '}
              {PROJECT_META.subtitle}
            </span>
          </div>
          <div className="mono" style={{ fontSize: '0.78rem' }}>
            Quantum Machine Learning & Remote Sensing · M.Tech Project Showcase
          </div>
        </div>
      </div>
    </footer>
  );
}
