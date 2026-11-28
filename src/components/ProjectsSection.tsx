'use client';
import { forwardRef } from 'react';
import { SIDE_PROJECTS, SECTION_HEADERS } from './data';

const ProjectsSection = forwardRef<HTMLElement>((_, ref) => (
  <section
    ref={ref}
    style={{
      padding: 'clamp(40px, 8vw, 80px) clamp(16px, 6vw, 48px)',
      maxWidth: 920, margin: '0 auto',
      position: 'relative', zIndex: 10,
    }}
  >
    {/* Header */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, letterSpacing: '3px',
        color: 'var(--gold)', opacity: 0.8,
      }}>
        {SECTION_HEADERS.projects.num}
      </span>

      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(24px, 4vw, 32px)',
        color: 'var(--text)', margin: 0,
      }}>
        {SECTION_HEADERS.projects.title}{' '}
        <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>
          {SECTION_HEADERS.projects.em}
        </em>
      </h2>

      <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
    </div>

    <p style={{
      fontFamily: "'Playfair Display', serif",
      fontStyle: 'italic',
      fontSize: 'clamp(14px, 2vw, 16px)',
      color: 'var(--text)', opacity: 0.65,
      maxWidth: 440, marginBottom: 48, lineHeight: 1.7,
    }}>
      {SECTION_HEADERS.projects.sub}
    </p>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {SIDE_PROJECTS.map(p => (
        <article
          key={p.name}
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 18,
            padding: 'clamp(20px, 4vw, 30px)',
            transition: 'border-color .2s, transform .2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(200,129,58,0.35)';
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.transform = '';
          }}
        >
          {/* Title row */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
            gap: 12, flexWrap: 'wrap', marginBottom: 6,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 26 }}>{p.icon}</span>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 900,
                color: 'var(--text)', margin: 0,
              }}>
                {p.name}
              </h3>
            </div>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9, letterSpacing: '3px', textTransform: 'uppercase',
              color: 'var(--gold)', padding: '4px 12px', borderRadius: 100,
              border: '1px solid rgba(200,129,58,0.45)',
            }}>
              {p.status}
            </span>
          </div>

          {/* One-liner */}
          <p style={{
            fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
            fontSize: 'clamp(15px, 2.2vw, 18px)', color: 'var(--gold)',
            marginBottom: 12,
          }}>
            {p.oneLiner}
          </p>

          {/* Why */}
          <p style={{
            fontSize: 'clamp(13px, 1.8vw, 15px)', lineHeight: 1.75,
            color: 'var(--text)', opacity: 0.78, marginBottom: 16, maxWidth: 680,
          }}>
            {p.why}
          </p>

          {/* What it does */}
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
            {p.points.map(pt => (
              <li key={pt} style={{
                display: 'flex', gap: 10,
                fontSize: 'clamp(13px, 1.8vw, 14px)', lineHeight: 1.65,
                color: 'var(--text)', opacity: 0.8,
              }}>
                <span style={{ color: 'var(--gold)', flexShrink: 0 }}>✦</span>
                {pt}
              </li>
            ))}
          </ul>
          {/* Next up */}
          <div style={{
            borderTop: '1px dashed var(--border)',
            paddingTop: 14, marginBottom: 20,
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9, letterSpacing: '3px', textTransform: 'uppercase',
              color: 'var(--gold)', opacity: 0.7, marginBottom: 10,
            }}>
              Next up
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {p.next.map(n => (
                <li key={n} style={{
                  display: 'flex', gap: 10,
                  fontSize: 'clamp(12px, 1.7vw, 13px)', lineHeight: 1.6,
                  color: 'var(--muted)',
                }}>
                  <span style={{ flexShrink: 0 }}>○</span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
          {/* Tags + links */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            gap: 14, flexWrap: 'wrap',
          }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {p.tags.map(t => (
                <span key={t} style={{
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                  padding: '3px 10px', borderRadius: 100,
                  border: '1px solid var(--border)', color: 'var(--muted)',
                }}>{t}</span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              {p.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10, letterSpacing: 2, textTransform: 'uppercase',
                    padding: '8px 16px', borderRadius: 100,
                    textDecoration: 'none', fontWeight: 700,
                    background: i === 0 ? 'var(--gold)' : 'transparent',
                    color: i === 0 ? 'var(--bg)' : 'var(--gold)',
                    border: i === 0 ? 'none' : '1px solid rgba(200,129,58,0.5)',
                  }}
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
));

ProjectsSection.displayName = 'ProjectsSection';
export default ProjectsSection;