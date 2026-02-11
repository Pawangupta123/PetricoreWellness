import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Petricor Wellness - Committed to Health';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1A8D42 0%, #146E34 50%, #0D5426 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            opacity: 0.08,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -100,
              right: -100,
              width: 400,
              height: 400,
              borderRadius: '50%',
              border: '2px solid white',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -150,
              left: -50,
              width: 500,
              height: 500,
              borderRadius: '50%',
              border: '2px solid white',
            }}
          />
        </div>

        {/* WHO-GMP Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(255,255,255,0.15)',
            padding: '10px 24px',
            borderRadius: '50px',
            marginBottom: '30px',
          }}
        >
          <span style={{ color: '#FFD700', fontSize: '20px' }}>&#10003;</span>
          <span style={{ color: 'white', fontSize: '18px', fontWeight: 600 }}>
            WHO-GMP Certified
          </span>
        </div>

        {/* Company Name */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <h1
            style={{
              color: 'white',
              fontSize: '72px',
              fontWeight: 800,
              margin: 0,
              letterSpacing: '-2px',
              lineHeight: 1,
            }}
          >
            Petricor Wellness
          </h1>
          <div
            style={{
              width: '80px',
              height: '4px',
              backgroundColor: '#FFD700',
              borderRadius: '2px',
              marginTop: '12px',
              marginBottom: '12px',
            }}
          />
          <p
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '28px',
              fontWeight: 500,
              margin: 0,
              letterSpacing: '4px',
              textTransform: 'uppercase',
            }}
          >
            Committed to Health
          </p>
        </div>

        {/* Product Categories */}
        <div
          style={{
            display: 'flex',
            gap: '16px',
            marginTop: '40px',
          }}
        >
          {['Tablets', 'Capsules', 'Softgels', 'Syrups'].map((item) => (
            <div
              key={item}
              style={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                color: 'rgba(255,255,255,0.9)',
                padding: '8px 20px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Website URL */}
        <p
          style={{
            position: 'absolute',
            bottom: '30px',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '16px',
            fontWeight: 500,
          }}
        >
          petricorwellness.com
        </p>
      </div>
    ),
    { ...size }
  );
}
