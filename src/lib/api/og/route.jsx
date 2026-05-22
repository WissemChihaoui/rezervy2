// app/api/og/route.jsx
import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title') || 'Rezervy'
  const subtitle = searchParams.get('subtitle') || 'Réservation beauté en ligne · Tunisie'

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '60px',
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Gold accent bar */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '8px',
          height: '100%',
          background: '#e8c97e',
          display: 'flex',
        }} />

        {/* Top decoration */}
        <div style={{
          position: 'absolute',
          top: '40px',
          right: '40px',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'rgba(232,201,126,0.08)',
          display: 'flex',
        }} />

        {/* Logo badge */}
        <div style={{ display: 'flex', marginBottom: '28px' }}>
          <div style={{
            background: '#e8c97e',
            borderRadius: '10px',
            padding: '10px 24px',
            fontSize: '26px',
            fontWeight: '800',
            color: '#1a1a2e',
            letterSpacing: '-0.5px',
            display: 'flex',
          }}>
            Rezervy
          </div>
        </div>

        {/* Title */}
        <div style={{
          fontSize: title.length > 35 ? '52px' : '64px',
          fontWeight: '700',
          color: '#ffffff',
          lineHeight: 1.1,
          marginBottom: '18px',
          maxWidth: '950px',
          display: 'flex',
        }}>
          {title}
        </div>

        {/* Subtitle */}
        <div style={{
          fontSize: '26px',
          color: '#a0aec0',
          fontWeight: '400',
          display: 'flex',
        }}>
          {subtitle}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}