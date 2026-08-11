import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Trophy, Code, Cpu, Terminal, CheckCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" style={{ paddingTop: '8.5rem', paddingBottom: '5rem', position: 'relative' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3.5rem', alignItems: 'center' }}>
        
        {/* Left Column: Intro */}
        <div>
          <div className="section-badge" style={{ marginBottom: '1.25rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 10px #10b981' }}></span>
            <span>Available for Full-Stack & Engineering Roles</span>
          </div>

          <h1 style={{ fontSize: '3.2rem', lineHeight: '1.15', marginBottom: '1.25rem' }}>
            Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '1.5rem' }}>
            {personalInfo.title}
          </h2>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2rem', maxWidth: '580px' }}>
            Computer Science undergraduate specializing in <strong style={{ color: '#fff' }}>MERN Stack</strong>, <strong style={{ color: '#fff' }}>Flutter</strong>, <strong style={{ color: '#fff' }}>Spring Boot</strong>, and hardware-software IoT integration. Winner of AARAMBH 3.0 Hackathon with 1000+ competitive programming problems solved.
          </p>

          {/* Key Stat Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
              <Trophy size={16} color="#f59e0b" />
              <span>AARAMBH 3.0 Winner</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
              <Code size={16} color="#3b82f6" />
              <span>1000+ SkillRack Solved</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
              <Cpu size={16} color="#10b981" />
              <span>IoT & AgriTech Dev</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="/Resume - Akshaya Guhan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Download size={18} />
              <span>Get Resume</span>
            </a>
            
            <div style={{ display: 'flex', gap: '0.75rem', marginLeft: '0.5rem' }}>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary-cyan)';
                  e.currentTarget.style.background = 'rgba(6,182,212,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }}
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#0077b5';
                  e.currentTarget.style.background = 'rgba(0,119,181,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={personalInfo.socials.email}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary-violet)';
                  e.currentTarget.style.background = 'rgba(139,92,246,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Code Terminal Showcase Card */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              top: '-30px',
              right: '-30px',
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none'
            }}
          />
          <div className="glass-card" style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
            {/* Terminal Top Bar */}
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', display: 'inline-block' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-subtle)', fontSize: '0.8rem' }}>
                <Terminal size={14} />
                <span>akshaya-developer-profile.ts</span>
              </div>
            </div>

            {/* Code snippet content */}
            <div style={{ padding: '1.5rem', fontFamily: 'monospace', fontSize: '0.875rem', lineHeight: '1.6', background: 'rgba(5, 8, 15, 0.95)' }}>
              <p style={{ color: '#818cf8' }}>
                <span style={{ color: '#f472b6' }}>const</span> engineer = {'{'}
              </p>
              <p style={{ paddingLeft: '1.25rem', color: '#94a3b8' }}>
                name: <span style={{ color: '#38bdf8' }}>"{personalInfo.name}"</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem', color: '#94a3b8' }}>
                college: <span style={{ color: '#38bdf8' }}>"Sri Eshwar College of Engg"</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem', color: '#94a3b8' }}>
                degree: <span style={{ color: '#38bdf8' }}>"B.E. CSE (2024-2028)"</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem', color: '#94a3b8' }}>
                stack: [<span style={{ color: '#4ade80' }}>"MERN"</span>, <span style={{ color: '#4ade80' }}>"Spring Boot"</span>, <span style={{ color: '#4ade80' }}>"Flutter"</span>, <span style={{ color: '#4ade80' }}>"Python"</span>],
              </p>
              <p style={{ paddingLeft: '1.25rem', color: '#94a3b8' }}>
                status: <span style={{ color: '#f59e0b' }}>"Building modern digital products"</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem', color: '#94a3b8' }}>
                hackathon: <span style={{ color: '#a78bfa' }}>"Winner @ AARAMBH 3.0"</span>,
              </p>
              <p style={{ color: '#818cf8' }}>{'};'}</p>
              
              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px dashed rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4ade80' }}>
                <CheckCircle size={16} />
                <span>Ready to compile innovative code...</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          #hero .container {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          #hero h1 {
            font-size: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
