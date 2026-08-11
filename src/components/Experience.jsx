import React from 'react';
import { Briefcase, Calendar, CheckCircle, ExternalLink, Code } from 'lucide-react';
import { internships } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        <div className="section-header">
          <div className="section-badge">
            <Briefcase size={16} />
            <span>Practical Training</span>
          </div>
          <h2 className="section-title">Internship Experience</h2>
          <p className="section-subtitle">
            Hands-on professional experience building scalable production web services and backend APIs.
          </p>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {internships.map((item, index) => (
            <div key={index} className="glass-card" style={{ padding: '2.25rem', borderLeft: '4px solid var(--primary-cyan)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>{item.role}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-cyan)', fontWeight: 600, fontSize: '1.05rem' }}>
                    <span>{item.company}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(6, 182, 212, 0.12)', border: '1px solid rgba(6, 182, 212, 0.3)', color: '#38bdf8', padding: '0.4rem 0.9rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: 600 }}>
                  <Calendar size={14} />
                  <span>{item.duration}</span>
                </div>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                {item.description}
              </p>

              <h4 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code size={18} color="var(--primary-violet)" />
                <span>Key Responsibilities & Deliverables:</span>
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.85rem', marginBottom: '1.75rem' }}>
                {item.keyTakeaways.map((takeaway, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', background: 'rgba(255,255,255,0.03)', padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <CheckCircle size={16} color="var(--primary-cyan)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{takeaway}</span>
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontSize: '0.825rem', color: 'var(--text-subtle)', fontWeight: 600, marginRight: '0.5rem' }}>Technologies Used:</span>
                {item.tech.map((t, idx) => (
                  <span key={idx} className="tech-badge">
                    {t}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
