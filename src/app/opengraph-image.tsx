import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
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
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(242, 244, 248, 0.22) 0%, rgba(0, 151, 217, 0.14) 36%, #0a0c10 74%)',
          color: '#f2f4f8',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: '-0.04em',
          }}
        >
          <span style={{ color: '#838587' }}>infinite</span>
          <span style={{ color: '#0097d9', marginLeft: '-14px' }}>sol</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 880 }}>
          <div
            style={{
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              marginBottom: 24,
              textTransform: 'uppercase',
            }}
          >
            Software for the way your business works
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#98a2b3',
              lineHeight: 1.4,
            }}
          >
            Custom Enterprise Software · Web & Mobile Platforms · AI Automation
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#98a2b3',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: 24,
          }}
        >
          <span>Dubai Internet City · Coimbatore, India</span>
          <span style={{ color: '#5cc8f5' }}>infinitesol.co</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
