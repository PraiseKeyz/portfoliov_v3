import { ImageResponse } from 'next/og'

import { site } from '@/content/site'

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0a0a0b',
          color: '#f3f3f1',
          fontFamily: 'monospace',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, color: '#f3f3f1' }}>
          <span style={{ color: '#e9a63c', marginRight: 16 }}>&gt;</span>
          praise
          <span style={{ display: 'flex', width: 18, height: 38, marginLeft: 4, background: '#e9a63c' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {site.name}
          </div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 40, color: '#e9a63c' }}>{site.role}</div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 26, color: '#9a9a96' }}>
            TypeScript · Node.js · NestJS · PostgreSQL · Docker
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#9a9a96' }}>
          <span>praiseadebayo.tech</span>
          <span>github.com/PraiseKeyz</span>
        </div>
      </div>
    ),
    size,
  )
}
