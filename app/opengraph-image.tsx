import { ImageResponse } from 'next/og'

import { site } from '@/content/site'

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const BG = '#0a0a0b'
const SURFACE = '#111214'
const BORDER = '#232428'
const FG = '#f3f3f1'
const MUTED = '#8b8c92'
const AMBER = '#e9a63c'

const SHIPPING = ['myfithub', 'packform', 'sentinel']

type FontWeight = 400 | 500 | 600

/** Fetches a Google font as TTF (Satori can't read woff2). Returns null on failure so the image still renders. */
async function loadGoogleFont(family: string, weight: FontWeight): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@${weight}`)
    ).text()
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
    if (!url) return null
    const res = await fetch(url)
    return res.ok ? await res.arrayBuffer() : null
  } catch {
    return null
  }
}

function Prompt({ children }: { children?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', fontSize: 30, color: FG }}>
      <span style={{ color: AMBER, marginRight: 18 }}>$</span>
      {children}
    </div>
  )
}

export default async function OpengraphImage() {
  const [mono, monoMedium, display] = await Promise.all([
    loadGoogleFont('IBM Plex Mono', 400),
    loadGoogleFont('IBM Plex Mono', 500),
    loadGoogleFont('Space Grotesk', 600),
  ])

  const fonts = [
    mono && { name: 'Plex Mono', data: mono, weight: 400 as const, style: 'normal' as const },
    monoMedium && { name: 'Plex Mono', data: monoMedium, weight: 500 as const, style: 'normal' as const },
    display && { name: 'Space Grotesk', data: display, weight: 600 as const, style: 'normal' as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: BG,
          backgroundImage: `radial-gradient(circle, ${BORDER} 1.5px, transparent 1.5px)`,
          backgroundSize: '26px 26px',
          fontFamily: 'Plex Mono',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 72,
            right: 72,
            top: 64,
            bottom: 64,
            display: 'flex',
            flexDirection: 'column',
            background: SURFACE,
            border: `2px solid ${BORDER}`,
            borderRadius: 18,
            boxShadow: '0 40px 80px -30px rgba(0,0,0,0.9)',
          }}
        >
          <div
            style={{
              height: 58,
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              padding: '0 26px',
              borderBottom: `2px solid ${BORDER}`,
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{ width: 14, height: 14, borderRadius: 7, background: BORDER, marginRight: 10 }}
              />
            ))}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                fontSize: 22,
                color: MUTED,
              }}
            >
              praise@portfolio ~
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', padding: '34px 52px', flex: 1 }}>
            <Prompt>whoami</Prompt>

            <div
              style={{
                display: 'flex',
                marginTop: 10,
                fontFamily: 'Space Grotesk',
                fontWeight: 600,
                fontSize: 98,
                lineHeight: 1.02,
                letterSpacing: -4,
                color: FG,
              }}
            >
              {site.name}
            </div>
            <div style={{ display: 'flex', marginTop: 8, fontSize: 38, fontWeight: 500, color: AMBER }}>
              {site.role}
            </div>

            <div style={{ display: 'flex', marginTop: 34 }}>
              <Prompt>ls ./shipping</Prompt>
            </div>
            <div style={{ display: 'flex', marginTop: 6, fontSize: 30, color: MUTED }}>
              {SHIPPING.map((name) => (
                <span key={name} style={{ marginRight: 44 }}>
                  {name}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', marginTop: 12 }}>
              <Prompt>
                <div style={{ width: 17, height: 34, background: AMBER }} />
              </Prompt>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
