import { ImageResponse } from 'next/og';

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
            'radial-gradient(circle at 78% 35%, rgba(110, 86, 255, 0.42) 0%, rgba(34, 240, 216, 0.14) 36%, #06060c 72%)',
          color: '#f4f5f8',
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
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #6e56ff 0%, #22f0d8 100%)',
              display: 'flex',
            }}
          />
          <span>
            infinite<span style={{ color: '#22f0d8' }}>sol</span>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 880 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              marginBottom: 24,
            }}
          >
            Software for the way your business works
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#98a0b8',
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
            color: '#98a0b8',
            borderTop: '1px solid rgba(180, 190, 255, 0.16)',
            paddingTop: 24,
          }}
        >
          <span>Dubai Internet City · Coimbatore, India</span>
          <span style={{ color: '#22f0d8' }}>infinitesol.co</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
