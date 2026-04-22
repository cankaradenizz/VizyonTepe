import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: '#1e1c1a',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0,
        }}
      >
        {/* Triangle peak */}
        <div style={{
          width: 0,
          height: 0,
          borderLeft: '7px solid transparent',
          borderRight: '7px solid transparent',
          borderBottom: '8px solid #c8915a',
          marginBottom: 2,
        }} />
        {/* VT text */}
        <div style={{
          fontSize: 11,
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: 1,
          lineHeight: 1,
        }}>
          VT
        </div>
      </div>
    ),
    { ...size }
  )
}
