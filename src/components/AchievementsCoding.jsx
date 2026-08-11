import React from 'react';
import { Trophy, Award, ExternalLink, Code2, ShieldCheck, Sparkles, CheckCircle } from 'lucide-react';
import { achievements, codingProfiles, certificates } from '../data/portfolioData';

export default function AchievementsCoding() {
  return (
    <section id="achievements" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Trophy size={16} />
            <span>Honors & Certifications</span>
          </div>
          <h2 className="section-title">Achievements & Coding Profiles</h2>
          <p className="section-subtitle">
            Recognized in web design hackathons, active competitive programmer, and certified in modern cloud & AI technologies.
          </p>
        </div>

        {/* Top 2-Column Section: Hackathons & Coding Stats */}
        <div className="grid-2" style={{ marginBottom: '3.5rem' }}>
          
          {/* Hackathons & Awards */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '0.6rem', background: 'rgba(245, 158, 11, 0.15)', borderRadius: '10px', color: '#f59e0b' }}>
                <Trophy size={24} />
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Hackathons & Competitions</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {achievements.map((item, index) => (
                <div
                  key={index}
                  style={{
                    padding: '1.15rem',
                    borderRadius: '14px',
                    background: item.highlight ? 'rgba(245, 158, 11, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                    border: item.highlight ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid rgba(255, 255, 255, 0.07)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '9999px',
                      background: item.highlight ? '#f59e0b' : 'rgba(255,255,255,0.1)',
                      color: item.highlight ? '#000' : '#fff'
                    }}>
                      {item.badge}
                    </span>
                    <span style={{ fontSize: '0.825rem', color: 'var(--text-subtle)', fontWeight: 600 }}>{item.year}</span>
                  </div>

                  <h4 style={{ fontSize: '1.1rem', marginTop: '0.2rem', color: '#fff' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Competitive Coding Profiles */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '0.6rem', background: 'rgba(59, 130, 246, 0.15)', borderRadius: '10px', color: '#3b82f6' }}>
                <Code2 size={24} />
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Coding Profiles & Metrics</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {codingProfiles.map((profile, index) => (
                <div
                  key={index}
                  style={{
                    padding: '1.25rem',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h4 style={{ fontSize: '1.2rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span>{profile.platform}</span>
                    </h4>
                    <a
                      href={profile.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.8rem',
                        color: 'var(--primary-cyan)',
                        textDecoration: 'none',
                        fontWeight: 600
                      }}
                    >
                      <span>Profile Link</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                    <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.75rem', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'block' }}>Global Rank</span>
                      <span style={{ fontSize: '1.25rem', fontWeight: 800, color: profile.color }}>{profile.globalRank}</span>
                    </div>

                    <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.75rem', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'block' }}>Problems Solved</span>
                      <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981' }}>{profile.problemsSolved}</span>
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.1)', border: '1px dashed rgba(139, 92, 246, 0.3)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Sparkles size={20} color="#a78bfa" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  Consistent daily algorithmic problem solving across Data Structures, Algorithms, and System Logic.
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Certifications Grid */}
        <div style={{ marginTop: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
            <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '8px', color: '#10b981' }}>
              <ShieldCheck size={22} />
            </div>
            <h3 style={{ fontSize: '1.5rem' }}>Verified Certifications</h3>
          </div>

          <div className="grid-3">
            {certificates.map((cert, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '1.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--primary-cyan)' }}>
                    {cert.category}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>{cert.year}</span>
                </div>

                <h4 style={{ fontSize: '1.05rem', marginBottom: '0.5rem', lineHeight: '1.35' }}>{cert.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Issuer: <strong style={{ color: '#fff' }}>{cert.issuer}</strong></p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
