import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1A8D42 0%, #146E34 100%)',
          borderRadius: '6px',
          fontFamily: 'sans-serif',
        }}
      >
        <span
          style={{
            color: 'white',
            fontSize: '22px',
            fontWeight: 800,
            lineHeight: 1,
          }}
        >
          P
        </span>
      </div>
    ),
    { ...size }
  );
}
