import { ImageResponse } from 'next/og';
import { supabase } from '@/shared/lib/supabase';

export const runtime = 'edge';
export const alt = 'Petricor Wellness Product';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const { data: product } = await supabase
    .from('products')
    .select('name, category, description, composition')
    .eq('slug', slug)
    .single();

  const name = product?.name || 'Product';
  const category = product?.category || 'Healthcare';
  const description = product?.description?.slice(0, 120) || '';

  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1A8D42 0%, #146E34 50%, #0D5426 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '60px',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background circles */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.08)',
            display: 'flex',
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
            border: '2px solid rgba(255,255,255,0.06)',
            display: 'flex',
          }}
        />

        {/* Top bar: Company + Category */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <span
            style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '24px',
              fontWeight: 600,
            }}
          >
            Petricor Wellness
          </span>
          <span
            style={{
              backgroundColor: 'rgba(255,255,255,0.15)',
              color: 'white',
              padding: '8px 20px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            {category}
          </span>
        </div>

        {/* Product Name */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          <h1
            style={{
              color: 'white',
              fontSize: name.length > 30 ? '52px' : '64px',
              fontWeight: 800,
              margin: 0,
              lineHeight: 1.1,
              letterSpacing: '-1px',
            }}
          >
            {name}
          </h1>
          <div
            style={{
              width: '60px',
              height: '4px',
              backgroundColor: '#FFD700',
              borderRadius: '2px',
            }}
          />
          {description && (
            <p
              style={{
                color: 'rgba(255,255,255,0.75)',
                fontSize: '22px',
                margin: 0,
                lineHeight: 1.4,
                maxWidth: '800px',
              }}
            >
              {description}...
            </p>
          )}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ color: '#FFD700', fontSize: '18px' }}>&#10003;</span>
            <span
              style={{
                color: 'rgba(255,255,255,0.6)',
                fontSize: '16px',
                fontWeight: 500,
              }}
            >
              WHO-GMP Certified
            </span>
          </div>
          <span
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: '16px',
            }}
          >
            petricorwellness.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
