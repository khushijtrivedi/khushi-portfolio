import { ImageResponse } from 'next/og';
import { SITE_META, SIDE_PROJECTS } from '../components/data';

export const runtime = 'edge';
export const alt = `${SITE_META.name} — ${SITE_META.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BG = '#f5ede2';
const TEXT = '#1e0f04';
const MUTED = '#6b4a33';
const GOLD = '#c8813a';
const CARD = '#ffffff';

const WORK = [
    {
    label: 'Fintech SaaS · AI layer',
    title: 'AI chatbot + 6 AI workflows',
    desc: 'Statement parsing, categorization, budgets, receipt matching, insight narratives. Chatbot creates accounts, budgets and goals.',
  },
  {
    label: 'flask.io · Live',
    title: 'Live SaaS, 8,000+ users',
    desc: 'AI to-do app: turns a request into a task list. Built the Stripe subscriptions that took it paid.',
  },
];

const SIDE = SIDE_PROJECTS.map(p => `${p.name}: ${p.oneLiner}`);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: BG,
          padding: '52px 60px',
          gap: 40,
        }}
      >
        {/* Left: who + what role */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 600 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              display: 'flex',
              fontSize: 28, fontWeight: 700, color: MUTED, marginBottom: 14,
            }}>
              {SITE_META.name}
            </div>

            <div style={{
              display: 'flex', flexDirection: 'column',
              fontSize: 66, fontWeight: 900, color: TEXT,
              lineHeight: 1.02, letterSpacing: -2,
            }}>
              <span>Full Stack &</span>
              <span style={{ color: GOLD }}>AI Engineer</span>
            </div>

            <div style={{
              display: 'flex',
              fontSize: 23, color: MUTED, marginTop: 20, lineHeight: 1.4,
            }}>
              I build AI features that actually ship: agents, LLM pipelines and the React, Node and AWS stack around them.
            </div>
          </div>

          {/* Open to */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 14,
            background: TEXT, color: BG,
            borderRadius: 100, padding: '14px 24px',
            fontSize: 20, fontWeight: 700, alignSelf: 'flex-start', marginTop: 34,
          }}>
            <div style={{ display: 'flex', width: 14, height: 14, borderRadius: 7, background: '#4caf50' }} />
            <span>Open to full-stack & AI roles · Remote / India</span>
          </div>
        </div>

        {/* Right: main work first */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16, width: 440 }}>
          {WORK.map(w => (
            <div
              key={w.title}
              style={{
                display: 'flex', flexDirection: 'column',
                background: CARD,
                border: `2px solid ${GOLD}33`,
                borderLeft: `8px solid ${GOLD}`,
                borderRadius: 18,
                padding: '16px 22px',
              }}
            >
              <div style={{
                display: 'flex',
                fontSize: 13, letterSpacing: 3, textTransform: 'uppercase',
                color: GOLD, fontWeight: 700, marginBottom: 6,
              }}>
                {w.label}
              </div>
              <div style={{ display: 'flex', fontSize: 26, fontWeight: 800, color: TEXT, marginBottom: 4 }}>
                {w.title}
              </div>
              <div style={{ display: 'flex', fontSize: 18, color: MUTED, lineHeight: 1.35 }}>
                {w.desc}
              </div>
            </div>
          ))}

          {/* Side projects, one small card */}
          <div style={{
            display: 'flex', flexDirection: 'column',
            border: `2px dashed ${GOLD}66`,
            borderRadius: 18,
            padding: '12px 22px',
          }}>
            <div style={{
              display: 'flex',
              fontSize: 13, letterSpacing: 3, textTransform: 'uppercase',
              color: GOLD, fontWeight: 700, marginBottom: 4,
            }}>
              Side projects
            </div>
            {SIDE.map(line => (
              <div key={line} style={{ display: 'flex', fontSize: 17, color: MUTED, lineHeight: 1.4 }}>
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}