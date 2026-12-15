import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// The preview image shown when the site link is shared (WhatsApp, LinkedIn, etc.).
// Generated once at build time.
export const alt = 'M-FORM — Aluminium Formwork Solutions, India';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/favicon.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0 90px',
          gap: 64,
          background: '#0d193f',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', background: '#ffffff', padding: 28 }}>
          <img src={logoSrc} width={220} height={220} alt="" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, letterSpacing: -2 }}>M-FORM</div>
          <div style={{ display: 'flex', fontSize: 40, color: '#93b4ff', marginTop: 8 }}>Aluminium Formwork Solutions</div>
          <div style={{ display: 'flex', width: 80, height: 4, background: '#1a49e6', margin: '32px 0' }} />
          <div style={{ display: 'flex', fontSize: 30, color: '#cbd5e1' }}>Design · Manufacture · Supply — across India</div>
        </div>
      </div>
    ),
    size,
  );
}
