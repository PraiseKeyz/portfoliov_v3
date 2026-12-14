import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

/** The p▌ mark at home-screen size, matching app/icon.svg. */
export default function AppleIcon() {
  const u = 180 / 32

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0a0a0b' }}>
        <div
          style={{
            position: 'absolute',
            left: 6 * u,
            top: 9.5 * u,
            width: 3.6 * u,
            height: 16.5 * u,
            background: '#f3f3f1',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 6 * u,
            top: 9.5 * u,
            width: 14 * u,
            height: 13 * u,
            borderRadius: 6.5 * u,
            border: `${3.6 * u}px solid #f3f3f1`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 21.5 * u,
            top: 8 * u,
            width: 4.8 * u,
            height: 14.5 * u,
            background: '#e9a63c',
          }}
        />
      </div>
    ),
    size,
  )
}
