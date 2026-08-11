import React, { useState } from 'react';
import { Rocket, Github, ExternalLink, Calendar, CheckCircle, Info, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'AgriTech / FinTech', 'Full Stack Web', 'IoT & Mobile App'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects">
      <div className="container">
        
        <div className="section-header">
          <div className="section-badge">
            <Rocket size={16} />
            <span>Featured Software</span>
          </div>
          <h2 className="section-title">Innovations & Projects</h2>
          <p className="section-subtitle">
            Engineered full-stack platforms, hardware-integrated smart gloves, and satellite-powered agri-tech systems.
          </p>
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.55rem 1.25rem',
                borderRadius: '9999px',
                background: selectedCategory === cat ? 'linear-gradient(135deg, var(--primary-cyan), var(--primary-indigo))' : 'rgba(255, 255, 255, 0.04)',
                border: selectedCategory === cat ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                color: selectedCategory === cat ? '#fff' : 'var(--text-muted)',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: selectedCategory === cat ? '0 4px 15px rgba(6, 182, 212, 0.3)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid-3">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                height: '100%',
                position: 'relative'
              }}
            >
              <div>
                {/* Category & Date Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '0.3rem 0.65rem',
                    borderRadius: '6px',
                    background: 'rgba(139, 92, 246, 0.15)',
                    color: '#c084fc',
                    border: '1px solid rgba(139, 92, 246, 0.3)'
                  }}>
                    {project.category}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                    <Calendar size={13} />
                    <span>{project.date}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem', lineHeight: '1.35' }}>
                  {project.title}
                </h3>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                  {project.summary}
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button
                  onClick={() => setActiveModalProject(project)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary-cyan)',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <Info size={15} />
                  <span>View Details</span>
                </button>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <a
                    href={project.github.frontend}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '0.4rem 0.65rem',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontSize: '0.775rem',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Github size={13} />
                    <span>Frontend</span>
                  </a>
                  <a
                    href={project.github.backend}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '0.4rem 0.65rem',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontSize: '0.775rem',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Github size={13} />
                    <span>Backend</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal Popup */}
      {activeModalProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
          onClick={() => setActiveModalProject(null)}
        >
          <div
            style={{
              background: '#0d1322',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '20px',
              maxWidth: '650px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem',
              position: 'relative',
              boxShadow: '0 20px 50px rgba(0,0,0,0.8)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalProject(null)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                color: '#fff',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>

            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-cyan)', textTransform: 'uppercase' }}>
              {activeModalProject.category} • {activeModalProject.date}
            </span>

            <h3 style={{ fontSize: '1.75rem', marginTop: '0.5rem', marginBottom: '1rem', lineHeight: '1.25' }}>
              {activeModalProject.title}
            </h3>

            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              {activeModalProject.detailedDescription}
            </p>

            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.85rem', color: '#fff' }}>Key Features & Architecture:</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.75rem' }}>
              {activeModalProject.keyFeatures.map((feat, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.925rem', color: 'var(--text-muted)' }}>
                  <CheckCircle size={16} color="var(--primary-cyan)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <h4 style={{ fontSize: '1.0rem', marginBottom: '0.75rem', color: 'var(--text-subtle)' }}>Tech Stack:</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
              {activeModalProject.techStack.map((tech, idx) => (
                <span key={idx} className="tech-badge" style={{ fontSize: '0.85rem' }}>
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href={activeModalProject.github.frontend}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.875rem' }}
              >
                <Github size={16} />
                <span>Frontend Repository</span>
              </a>
              <a
                href={activeModalProject.github.backend}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.875rem' }}
              >
                <Github size={16} />
                <span>Backend Repository</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
