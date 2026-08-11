import React from 'react';
import { GraduationCap, School, Award, CheckCircle2, BookOpen } from 'lucide-react';
import { education, personalInfo } from '../data/portfolioData';

export default function AboutEducation() {
  return (
    <section id="about" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={16} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">Education & Academic Journey</h2>
          <p className="section-subtitle">
            Pursing Computer Science & Engineering with distinction while engaging in continuous hands-on technical development.
          </p>
        </div>

        {/* Top Summary Card */}
        <div className="glass-card" style={{ marginBottom: '2.5rem', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem' }}>
            <div style={{ padding: '0.85rem', background: 'rgba(139, 92, 246, 0.2)', borderRadius: '12px', color: '#a78bfa' }}>
              <BookOpen size={28} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Continuous Academic & Technical Growth</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
                {personalInfo.about}
              </p>
            </div>
          </div>
        </div>

        {/* Education Timeline Grid */}
        <div className="grid-3">
          {education.map((item, index) => (
            <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{
                    padding: '0.5rem',
                    borderRadius: '10px',
                    background: index === 0 ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255,255,255,0.05)',
                    color: index === 0 ? 'var(--primary-cyan)' : 'var(--text-muted)'
                  }}>
                    {index === 0 ? <GraduationCap size={22} /> : <School size={22} />}
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, padding: '0.25rem 0.65rem', borderRadius: '9999px', background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
                    {item.duration}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>{item.institution}</h3>
                <p style={{ color: 'var(--primary-cyan)', fontWeight: 600, fontSize: '0.925rem', marginBottom: '0.75rem' }}>
                  {item.degree}
                </p>

                <div style={{
                  display: 'inline-block',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#34d399',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  marginBottom: '1.25rem'
                }}>
                  {item.score}
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {item.highlights.map((hl, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <CheckCircle2 size={14} color="var(--primary-violet)" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: '0.8rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {item.type}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
