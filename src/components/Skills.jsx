import React, { useState } from 'react';
import { Cpu, Code2, Layers, Database, Wrench, Brain, Check } from 'lucide-react';
import { skills } from '../data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Cpu },
    { id: 'languages', label: 'Languages', icon: Code2 },
    { id: 'frameworks', label: 'Frameworks', icon: Layers },
    { id: 'databases', label: 'Databases', icon: Database },
    { id: 'tools', label: 'Tools', icon: Wrench },
    { id: 'concepts', label: 'Core CS', icon: Brain },
  ];

  return (
    <section id="skills">
      <div className="container">
        
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={16} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            A comprehensive toolset across modern web development, backend microservices, mobile apps, databases, and software fundamentals.
          </p>
        </div>

        {/* Tab Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '3rem' }}>
          {categories.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '9999px',
                  background: isActive ? 'linear-gradient(135deg, var(--primary-indigo), var(--primary-violet))' : 'rgba(255, 255, 255, 0.04)',
                  border: isActive ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                  color: isActive ? '#fff' : 'var(--text-muted)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isActive ? '0 4px 15px rgba(139, 92, 246, 0.35)' : 'none'
                }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Cards Display Grid */}
        <div className="grid-2">

          {/* Programming Languages */}
          {(activeTab === 'all' || activeTab === 'languages') && (
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(6, 182, 212, 0.15)', borderRadius: '8px', color: 'var(--primary-cyan)' }}>
                  <Code2 size={22} />
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>Programming Languages</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {skills.languages.map((lang, index) => (
                  <div key={index}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.9rem', fontWeight: 600 }}>
                      <span>{lang.name}</span>
                      <span style={{ color: 'var(--primary-cyan)' }}>{lang.level}%</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${lang.level}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #06b6d4, #3b82f6)',
                          borderRadius: '4px',
                          transition: 'width 1s ease-in-out'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Web & Mobile Frameworks */}
          {(activeTab === 'all' || activeTab === 'frameworks') && (
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(139, 92, 246, 0.15)', borderRadius: '8px', color: 'var(--primary-violet)' }}>
                  <Layers size={22} />
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>Frameworks & Libraries</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {skills.frameworks.map((fw, index) => (
                  <div key={index}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.9rem', fontWeight: 600 }}>
                      <span>{fw.name}</span>
                      <span style={{ color: 'var(--primary-violet)' }}>{fw.level}%</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${fw.level}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #8b5cf6, #c084fc)',
                          borderRadius: '4px',
                          transition: 'width 1s ease-in-out'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Databases */}
          {(activeTab === 'all' || activeTab === 'databases') && (
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '8px', color: '#10b981' }}>
                  <Database size={22} />
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>Databases & Storage</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {skills.databases.map((db, index) => (
                  <div key={index}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.9rem', fontWeight: 600 }}>
                      <span>{db.name}</span>
                      <span style={{ color: '#10b981' }}>{db.level}%</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${db.level}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #10b981, #34d399)',
                          borderRadius: '4px'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Developer Tools */}
          {(activeTab === 'all' || activeTab === 'tools') && (
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(245, 158, 11, 0.15)', borderRadius: '8px', color: '#f59e0b' }}>
                  <Wrench size={22} />
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>Developer Tools & Platforms</h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {skills.tools.map((tool, index) => (
                  <span
                    key={index}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      color: 'var(--text-main)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <Check size={14} color="#f59e0b" />
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Core Computer Science Concepts */}
          {(activeTab === 'all' || activeTab === 'concepts') && (
            <div className="glass-card" style={{ gridColumn: activeTab === 'concepts' ? 'span 2' : 'span 2' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ padding: '0.5rem', background: 'rgba(236, 72, 153, 0.15)', borderRadius: '8px', color: '#ec4899' }}>
                  <Brain size={22} />
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>Core Computer Science Fundamentals</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                {skills.coreConcepts.map((concept, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '0.85rem 1.15rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ec4899' }}></div>
                    <span style={{ fontSize: '0.925rem', fontWeight: 600 }}>{concept}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
