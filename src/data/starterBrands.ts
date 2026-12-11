import type { BrandAsset, BrandKit } from '../types/brand';

export const ZERORAPID_PRIMARY_LOCKUP_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 903.44 233.73">
  <g>
    <polygon points="92.8 116.91 138.79 176.74 109.71 176.74 63.73 116.93 63.72 116.91 63.73 116.89 109.72 57.08 138.79 57.08 92.8 116.91"/>
    <polygon points="244.76 116.91 198.77 176.74 227.85 176.74 273.83 116.93 273.84 116.91 273.83 116.89 227.84 57.08 198.77 57.08 244.76 116.91"/>
    <path d="M162.34,176.2q2.55-23.78,5.09-47.56h-33.98l41.75-71.66q-2.53,23.78-5.07,47.55h33.98Q183.23,140.36,162.34,176.2Z"/>
  </g>
  <g>
    <path d="M301.23,136.79l29.11-39.94h15.58l-29.2,39.94H301.23ZM301.23,145.81v-9.02l8.52-2.05h35.43v11.07H301.23ZM302.87,98.99v-11.07h43.05v8.93l-8.7,2.14H302.87Z"/>
    <path d="M364.04,145.81v-57.89h12.87v57.89H364.04ZM373.88,98.99v-11.07h31.32v11.07H373.88ZM373.88,121.62v-10.74h28.86v10.74H373.88ZM373.88,145.81v-11.15h31.73v11.15H373.88Z"/>
    <path d="M424.31,145.81v-57.89h12.87v57.89H424.31ZM434.15,121.95v-9.51h12.21q3.86,0,5.95-1.97t2.09-5.33q0-3.12-2.05-5.17-2.05-2.05-5.9-2.05h-12.3v-10h13.77q5.74,0,10.09,2.17,4.34,2.17,6.8,6.03,2.46,3.85,2.46,8.85,0,5.09-2.46,8.9-2.46,3.81-6.88,5.94-4.43,2.14-10.42,2.14H434.15ZM455.79,145.81l-18.04-24.93,11.81-3.2,21.49,28.13H455.79Z"/>
    <path d="M513.85,146.79q-6.56,0-12.09-2.29t-9.72-6.4-6.48-9.55-2.3-11.77,2.3-11.81,6.4-9.47,9.63-6.31,12.1-2.26,12.01,2.26,9.67,6.31,6.44,9.51,2.3,11.85q0,6.32-2.3,11.77-2.29,5.45-6.39,9.51-4.1,4.06-9.64,6.36Q520.25,146.79,513.85,146.79ZM513.69,135.07q5.16,0,9.06-2.3,3.89-2.29,6.02-6.44,2.14-4.14,2.14-9.55,0-4.1-1.23-7.42-1.23-3.32-3.53-5.74-2.3-2.42-5.45-3.69-3.16-1.27-7.01-1.27-5.17,0-9.07,2.25-3.89,2.26-6.02,6.32-2.14,4.06-2.13,9.55,0,4.1,1.23,7.46,1.23,3.37,3.48,5.78,2.26,2.42,5.45,3.74Q509.83,135.07,513.69,135.07Z"/>
    <path d="M562.15,145.81v-57.89h12.87v57.89H562.15ZM571.99,121.95v-9.51h12.22q3.85,0,5.94-1.97t2.09-5.33q0-3.12-2.05-5.17-2.05-2.05-5.9-2.05h-12.3v-10h13.77q5.74,0,10.09,2.17,4.35,2.17,6.81,6.03,2.46,3.85,2.46,8.85,0,5.09-2.46,8.9-2.47,3.81-6.89,5.94-4.43,2.14-10.42,2.14H571.99ZM593.64,145.81l-18.04-24.93,11.8-3.2,21.49,28.13H593.64Z"/>
    <path d="M618.15,145.81l22.96-57.89h11.65l22.71,57.89h-13.61l-17.38-48.05h4.67l-17.63,48.05H618.15ZM631.19,135.31v-10.49h31.57v10.49H631.19Z"/>
    <path d="M691.46,145.81v-57.89h12.88v57.89H691.46ZM701.3,124.73v-10h12.47q2.37,0,4.34-.98t3.12-2.87,1.15-4.6-1.15-4.51-3.12-2.87-4.34-.98h-12.47v-10h14.35q5.49,0,9.92,2.21,4.43,2.21,7.01,6.36,2.59,4.14,2.59,9.79,0,5.66-2.59,9.8-2.58,4.15-7.01,6.4-4.43,2.26-9.92,2.25H701.3Z"/>
    <path d="M752.22,145.81v-57.89h12.88v57.89H752.22Z"/>
    <path d="M786.09,145.81v-57.89h12.87v57.89H786.09ZM794.78,145.81v-11.32h14.35q5.25,0,9.18-2.09t6.07-6.11,2.14-9.51-2.18-9.43-6.07-6.07-9.14-2.13h-14.76v-11.23h14.93q6.55,0,12.09,2.09,5.53,2.09,9.68,5.98,4.14,3.9,6.39,9.19,2.26,5.29,2.26,11.68,0,6.32-2.26,11.65-2.25,5.33-6.35,9.18-4.1,3.86-9.64,5.99-5.53,2.13-12.01,2.13H794.78Z"/>
  </g>
</svg>`;

export const ZERORAPID_PRIMARY_LOCKUP_INVERSE_SVG = ZERORAPID_PRIMARY_LOCKUP_SVG.replace(
  'viewBox="0 0 903.44 233.73">',
  'viewBox="0 0 903.44 233.73" fill="#FFFFFF">'
);

export const ZERORAPID_SYMBOL_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 233.86 233.73">
  <polygon points="51.33 116.91 91.03 168.57 65.92 168.57 26.23 116.92 26.22 116.91 26.23 116.89 65.93 65.24 91.03 65.24 51.33 116.91"/>
  <polygon points="182.53 116.91 142.83 168.57 167.94 168.57 207.63 116.92 207.64 116.91 207.63 116.89 167.93 65.24 142.83 65.24 182.53 116.91"/>
  <path d="M111.37,168.1q2.2-20.53,4.39-41.07h-29.34l36.06-61.87q-2.19,20.53-4.39,41.06h29.35Q129.41,137.15,111.37,168.1Z"/>
</svg>`;

export const ZERORAPID_SYMBOL_INVERSE_SVG = ZERORAPID_SYMBOL_SVG.replace(
  'viewBox="0 0 233.86 233.73">',
  'viewBox="0 0 233.86 233.73" fill="#FFFFFF">'
);

export const ZERORAPID_WORDMARK_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 903.44 233.73">
  <path d="M63.87,145.57l41.94-57.53h22.44l-42.05,57.53H63.87ZM63.87,158.56v-12.99l12.29-2.96h51.03v15.95H63.87ZM66.24,91.11v-15.94h62.01v12.87l-12.52,3.07H66.24Z"/>
  <path d="M154.35,158.56v-83.39h18.55v83.39H154.35ZM168.53,91.11v-15.94h45.12v15.94H168.53ZM168.53,123.71v-15.47h41.57v15.47H168.53ZM168.53,158.56v-16.07h45.71v16.07H168.53Z"/>
  <path d="M241.17,158.56v-83.39h18.55v83.39H241.17ZM255.34,124.19v-13.71h17.6q5.56,0,8.57-2.83t3.01-7.68q0-4.49-2.95-7.44-2.96-2.95-8.51-2.95h-17.72v-14.41h19.85q8.27,0,14.53,3.13,6.26,3.13,9.8,8.68,3.54,5.55,3.55,12.76,0,7.32-3.55,12.81-3.54,5.49-9.92,8.57-6.38,3.07-15,3.07H255.34ZM286.53,158.56l-25.99-35.91,17.01-4.61,30.95,40.52H286.53Z"/>
  <path d="M370.16,159.98q-9.45,0-17.43-3.31t-13.99-9.21-9.34-13.76-3.3-16.96,3.3-17,9.22-13.65,13.88-9.09,17.42-3.25,17.3,3.25,13.94,9.09,9.28,13.7,3.3,17.07q0,9.1-3.3,16.95-3.31,7.86-9.22,13.71-5.9,5.84-13.88,9.15Q379.37,159.97,370.16,159.98ZM369.92,143.09q7.44,0,13.05-3.31,5.61-3.31,8.68-9.27,3.07-5.97,3.08-13.77,0-5.9-1.78-10.69-1.77-4.78-5.08-8.26-3.3-3.49-7.85-5.32-4.55-1.83-10.1-1.83-7.44,0-13.05,3.25-5.61,3.25-8.68,9.09-3.08,5.85-3.07,13.76,0,5.91,1.77,10.75,1.77,4.85,5.02,8.33,3.24,3.49,7.85,5.38Q364.37,143.09,369.92,143.09Z"/>
  <path d="M439.73,158.56v-83.39h18.54v83.39H439.73ZM453.9,124.19v-13.71h17.6q5.55,0,8.57-2.83t3.01-7.68q0-4.49-2.95-7.44-2.96-2.95-8.51-2.95h-17.72v-14.41h19.85q8.26,0,14.53,3.13,6.26,3.13,9.8,8.68,3.54,5.55,3.54,12.76,0,7.32-3.54,12.81-3.54,5.49-9.92,8.57-6.38,3.07-15,3.07H453.9ZM485.09,158.56l-25.99-35.91,17.01-4.61,30.95,40.52H485.09Z"/>
  <path d="M520.41,158.56l33.07-83.39h16.77l32.72,83.39h-19.61l-25.04-69.22h6.73l-25.39,69.22H520.41ZM539.19,143.44v-15.12h45.47v15.12H539.19Z"/>
  <path d="M626,158.56v-83.39h18.55v83.39H626ZM640.18,128.2v-14.41h17.95q3.43,0,6.26-1.41t4.49-4.14,1.66-6.62-1.66-6.49-4.49-4.14-6.26-1.41h-17.95v-14.41h20.67q7.91,0,14.29,3.19,6.38,3.18,10.1,9.15,3.72,5.97,3.72,14.11,0,8.16-3.72,14.12-3.72,5.97-10.1,9.21-6.38,3.25-14.29,3.25H640.18Z"/>
  <path d="M713.53,158.56v-83.39h18.55v83.39H713.53Z"/>
  <path d="M762.31,158.56v-83.39h18.55v83.39H762.31ZM774.83,158.56v-16.3h20.68q7.55,0,13.23-3.01t8.74-8.8,3.07-13.71-3.13-13.58-8.74-8.74-13.17-3.07h-21.27v-16.18h21.5q9.45,0,17.43,3.01,7.97,3.01,13.93,8.62,5.97,5.61,9.22,13.23,3.24,7.62,3.25,16.83,0,9.1-3.25,16.78-3.25,7.68-9.16,13.23-5.91,5.55-13.88,8.62-7.97,3.07-17.3,3.07H774.83Z"/>
</svg>`;

export const ZERORAPID_WORDMARK_INVERSE_SVG = ZERORAPID_WORDMARK_SVG.replace(
  'viewBox="0 0 903.44 233.73">',
  'viewBox="0 0 903.44 233.73" fill="#FFFFFF">'
);

const ZERORAPID_OG_BANNER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#111318"/>
  <rect x="64" y="64" width="1072" height="502" rx="24" stroke="#282E3B" stroke-width="2" fill="#161920"/>
  <rect x="116" y="106" width="84" height="84" rx="20" fill="#FC8019"/>
  <g transform="translate(111 101) scale(0.4)" fill="#FFFFFF">
    <polygon points="51.33 116.91 91.03 168.57 65.92 168.57 26.23 116.92 26.22 116.91 26.23 116.89 65.93 65.24 91.03 65.24 51.33 116.91"/>
    <polygon points="182.53 116.91 142.83 168.57 167.94 168.57 207.63 116.92 207.64 116.91 207.63 116.89 167.93 65.24 142.83 65.24 182.53 116.91"/>
    <path d="M111.37,168.1q2.2-20.53,4.39-41.07h-29.34l36.06-61.87q-2.19,20.53-4.39,41.06h29.35Q129.41,137.15,111.37,168.1Z"/>
  </g>
  <text x="116" y="294" font-family="Outfit, sans-serif" font-size="64" font-weight="700" fill="#FFFFFF">ZERORAPID</text>
  <text x="116" y="356" font-family="Outfit, sans-serif" font-size="28" font-weight="500" fill="#FC8019">Zero Lag, Rapid Delivery · Tech + Human Intelligence</text>
  <text x="116" y="420" font-family="Outfit, sans-serif" font-size="21" font-weight="400" fill="#CBD5E1">Next-Generation Digital Marketing Agency Made for the Next Billion Users</text>
  <line x1="116" y1="488" x2="1084" y2="488" stroke="#282E3B" stroke-width="1.5"/>
  <text x="116" y="528" font-family="JetBrains Mono, monospace" font-size="18" fill="#94A3B8">1200 × 630 · ZERORAPID OFFICIAL BRAND SOURCE</text>
</svg>`;

const ZERORAPID_EMAIL_SIGNATURE_HTML = `<!doctype html>
<html>
  <body style="margin:0;padding:16px;font-family:'Outfit',Arial,sans-serif;color:#111318;">
    <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
      <tr>
        <td style="padding-right:16px;border-right:2px solid #FC8019;vertical-align:middle;">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 233.86 233.73" width="44" height="44" fill="#111318">
            <polygon points="51.33 116.91 91.03 168.57 65.92 168.57 26.23 116.92 26.22 116.91 26.23 116.89 65.93 65.24 91.03 65.24 51.33 116.91"/>
            <polygon points="182.53 116.91 142.83 168.57 167.94 168.57 207.63 116.92 207.64 116.91 207.63 116.89 167.93 65.24 142.83 65.24 182.53 116.91"/>
            <path d="M111.37,168.1q2.2-20.53,4.39-41.07h-29.34l36.06-61.87q-2.19,20.53-4.39,41.06h29.35Q129.41,137.15,111.37,168.1Z"/>
          </svg>
        </td>
        <td style="padding-left:16px;vertical-align:middle;">
          <div style="font-size:15px;font-weight:700;color:#111318;">Team ZeroRapid</div>
          <div style="font-size:12px;color:#6E6E73;margin-top:2px;">Next-Gen Digital Marketing Agency · Built for the Next Billion Users</div>
          <div style="font-size:12px;color:#FC8019;font-weight:600;margin-top:6px;">Zero Lag, Rapid Delivery · Tech + Human Intelligence</div>
        </td>
      </tr>
    </table>
  </body>
</html>`;

export const STARTER_BRANDS: BrandKit[] = [
  {
    id: 'brand-zerorapid',
    name: 'ZeroRapid',
    slug: 'zerorapid',
    industry: 'Next-Gen Digital Marketing Agency · Next Billion Users',
    versionLabel: 'v1.0 Standard',
    updatedAt: '2026-12-11T09:56:00.000Z',
    styleGuide: {
      tagline:
        'Next-generation digital marketing agency made for the next billion users — powered by Zero Lag, Rapid Delivery, Technology & Human Intelligence.',
      mission:
        'ZeroRapid is born from a singular thought process: Zero Lag, Rapid Delivery. Our <⚡> mark unites structured technology brackets with the living spark of human intelligence—representing who we are together: creative, human-behavior storytellers crafting high-velocity digital marketing built for the next billion users.',
      voicePillars: [
        {
          id: 'vp-1',
          title: 'Zero Lag, Rapid Delivery',
          description:
            'Zero friction from cultural insight to live campaign. We move at the speed of digital behavior so brands never miss the moment.',
        },
        {
          id: 'vp-2',
          title: 'Tech + Human Intelligence',
          description:
            'Code brackets meet human spark. Technology amplifies intuition—pairing sharp data systems with genuine creative craft.',
        },
        {
          id: 'vp-3',
          title: 'Human Behavior Storytellers',
          description:
            'We read how real people think, scroll, share, and decide—turning human behavior into stories built for the next billion users.',
        },
      ],
      clearspaceRule:
        'Maintain clearspace equal to at least 1x the height of the ZeroRapid <⚡> symbol on all four sides.',
      minDigitalWidthPx: 120,
      minPrintWidthMm: 28,
      spacingBasePx: 8,
      borderRadiusPx: 12,
      colors: [
        {
          id: 'c-zr-orange',
          name: 'Swiggy Orange',
          role: 'primary',
          hex: '#FC8019',
          tokenName: 'zerorapid-orange',
          usage: 'Signature brand accent, high-energy CTAs, active highlights, and storytelling emphasis',
        },
        {
          id: 'c-zr-carbon',
          name: 'ZeroRapid Carbon',
          role: 'primary',
          hex: '#111318',
          tokenName: 'zerorapid-carbon',
          usage: 'Primary logo lockup, symbol mark, and high-contrast Outfit headlines',
        },
        {
          id: 'c-zr-white',
          name: 'Pure Signal White',
          role: 'neutral',
          hex: '#FFFFFF',
          tokenName: 'zerorapid-white',
          usage: 'Inverse logo lockups on dark surfaces and clean card elevations',
        },
        {
          id: 'c-zr-canvas',
          name: 'Studio Canvas',
          role: 'neutral',
          hex: '#F5F5F7',
          tokenName: 'zerorapid-canvas',
          usage: 'Breathable application canvas and neutral campaign presentation surfaces',
        },
        {
          id: 'c-zr-muted',
          name: 'Graphite Muted',
          role: 'secondary',
          hex: '#6E6E73',
          tokenName: 'zerorapid-muted',
          usage: 'Supporting captions, technical specs, and metadata dividers',
        },
        {
          id: 'c-zr-emerald',
          name: 'Verified Emerald',
          role: 'semantic',
          hex: '#16A34A',
          tokenName: 'zerorapid-verified',
          usage: 'WCAG pass indicators and approved asset usage states',
        },
        {
          id: 'c-zr-amber',
          name: 'Amber Notice',
          role: 'semantic',
          hex: '#D97706',
          tokenName: 'zerorapid-caution',
          usage: 'Print bleed notices and caution guidelines',
        },
        {
          id: 'c-zr-crimson',
          name: 'Alert Crimson',
          role: 'semantic',
          hex: '#DC2626',
          tokenName: 'zerorapid-restricted',
          usage: 'Prohibited logo treatments and restricted Don’t rules',
        },
      ],
      typography: [
        {
          id: 't-display',
          role: 'Display Hero',
          fontFamily: 'Outfit',
          weight: '700',
          sizePx: 48,
          lineHeight: 1.1,
          letterSpacing: '-0.025em',
          sampleText: 'Zero Lag. Rapid Delivery.',
        },
        {
          id: 't-h2',
          role: 'Section Heading',
          fontFamily: 'Outfit',
          weight: '600',
          sizePx: 28,
          lineHeight: 1.25,
          letterSpacing: '-0.015em',
          sampleText: 'Technology & Human Intelligence',
        },
        {
          id: 't-body',
          role: 'Body & Storytelling',
          fontFamily: 'Outfit',
          weight: '400',
          sizePx: 16,
          lineHeight: 1.6,
          letterSpacing: '0em',
          sampleText:
            'Outfit is ZeroRapid’s unified typeface—clean, geometric, and expressive for creative human-behavior storytelling.',
        },
        {
          id: 't-mono',
          role: 'Code & Specs',
          fontFamily: 'JetBrains Mono',
          weight: '500',
          sizePx: 13,
          lineHeight: 1.45,
          letterSpacing: '0em',
          sampleText: '#FC8019 · Outfit · Lucide Icons · SVG / TSX / PNG',
        },
      ],
      guidelines: [
        {
          id: 'g-1',
          type: 'do',
          title: 'Preserve the <⚡> mark geometry',
          description:
            'The brackets represent technology and the bolt represents human intelligence & speed. Always export directly from these standard SVG files.',
        },
        {
          id: 'g-2',
          type: 'do',
          title: 'Pair Outfit with Swiggy Orange (#FC8019)',
          description:
            'Use Outfit across all headings and UI copy, paired with Swiggy Orange accents and Lucide 2px stroke icons for cohesive brand expression.',
        },
        {
          id: 'g-3',
          type: 'dont',
          title: 'Do not separate or distort the mark',
          description:
            'Never alter the spacing between the <> brackets and lightning bolt, or stretch the ZERORAPID wordmark.',
        },
        {
          id: 'g-4',
          type: 'dont',
          title: 'Avoid unapproved colors or drop shadows',
          description:
            'Use ZeroRapid Carbon (#111318), Pure White (#FFFFFF), or Swiggy Orange (#FC8019)—never bevels, glows, or off-brand gradients.',
        },
      ],
    },
  },
];

export const STARTER_ASSETS: BrandAsset[] = [
  {
    id: 'asset-zr-primary-lockup',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Primary Horizontal Lockup',
    category: 'logo',
    logoVariant: 'primary',
    description:
      'Standard horizontal lockup combining the <> lightning symbol (technology + human intelligence) with the ZERORAPID wordmark.',
    tags: ['standard', 'lockup', 'horizontal', 'light-bg'],
    pinned: true,
    preferredBg: 'light',
    primaryFormat: 'SVG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-lockup-svg',
        format: 'SVG',
        mimeType: 'image/svg+xml',
        fileName: 'zerorapid-lockup-primary.svg',
        sizeBytes: ZERORAPID_PRIMARY_LOCKUP_SVG.length,
        inlineContent: ZERORAPID_PRIMARY_LOCKUP_SVG,
        width: 903,
        height: 234,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-symbol',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Symbol Mark',
    category: 'logo',
    logoVariant: 'icon-mark',
    description:
      'Standalone <⚡> symbol uniting technology brackets and human intelligence—ideal for app icons, avatars, and favicons.',
    tags: ['standard', 'symbol', 'icon', 'favicon', 'square'],
    pinned: true,
    preferredBg: 'checker-light',
    primaryFormat: 'SVG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-symbol-svg',
        format: 'SVG',
        mimeType: 'image/svg+xml',
        fileName: 'zerorapid-symbol-mark.svg',
        sizeBytes: ZERORAPID_SYMBOL_SVG.length,
        inlineContent: ZERORAPID_SYMBOL_SVG,
        width: 234,
        height: 234,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-wordmark',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Wordmark Only',
    category: 'logo',
    logoVariant: 'wordmark',
    description:
      'Standard ZERORAPID geometric logotype for wide campaign headers, footers, merchandise, and editorial spreads.',
    tags: ['standard', 'wordmark', 'logotype', 'header'],
    pinned: true,
    preferredBg: 'light',
    primaryFormat: 'SVG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-wordmark-svg',
        format: 'SVG',
        mimeType: 'image/svg+xml',
        fileName: 'zerorapid-wordmark.svg',
        sizeBytes: ZERORAPID_WORDMARK_SVG.length,
        inlineContent: ZERORAPID_WORDMARK_SVG,
        width: 903,
        height: 234,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-lockup-inverse',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Lockup (Inverse White)',
    category: 'logo',
    logoVariant: 'monochrome',
    description:
      'Pure white inverse horizontal lockup engineered for dark mode surfaces, keynote slides, video end-cards, and photography.',
    tags: ['standard', 'dark-mode', 'inverse', 'white', 'lockup'],
    pinned: true,
    preferredBg: 'dark',
    primaryFormat: 'SVG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-lockup-inv-svg',
        format: 'SVG',
        mimeType: 'image/svg+xml',
        fileName: 'zerorapid-lockup-inverse.svg',
        sizeBytes: ZERORAPID_PRIMARY_LOCKUP_INVERSE_SVG.length,
        inlineContent: ZERORAPID_PRIMARY_LOCKUP_INVERSE_SVG,
        width: 903,
        height: 234,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-symbol-inverse',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Symbol (Inverse White)',
    category: 'logo',
    logoVariant: 'monochrome',
    description:
      'Pure white standalone ZeroRapid <> lightning emblem for dark navigation bars, launch screens, and campaign overlays.',
    tags: ['standard', 'dark-mode', 'inverse', 'symbol', 'white'],
    pinned: false,
    preferredBg: 'dark',
    primaryFormat: 'SVG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-symbol-inv-svg',
        format: 'SVG',
        mimeType: 'image/svg+xml',
        fileName: 'zerorapid-symbol-inverse.svg',
        sizeBytes: ZERORAPID_SYMBOL_INVERSE_SVG.length,
        inlineContent: ZERORAPID_SYMBOL_INVERSE_SVG,
        width: 234,
        height: 234,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-wordmark-inverse',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Wordmark (Inverse White)',
    category: 'logo',
    logoVariant: 'monochrome',
    description:
      'Pure white ZERORAPID typographic wordmark for dark mode footers, presentation decks, and dark digital media.',
    tags: ['standard', 'dark-mode', 'inverse', 'wordmark', 'white'],
    pinned: false,
    preferredBg: 'dark',
    primaryFormat: 'SVG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-wordmark-inv-svg',
        format: 'SVG',
        mimeType: 'image/svg+xml',
        fileName: 'zerorapid-wordmark-inverse.svg',
        sizeBytes: ZERORAPID_WORDMARK_INVERSE_SVG.length,
        inlineContent: ZERORAPID_WORDMARK_INVERSE_SVG,
        width: 903,
        height: 234,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-social-og',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid OpenGraph Campaign Banner',
    category: 'social',
    logoVariant: 'na',
    description:
      '1200×630 Swiggy Orange & Carbon social share banner built in Outfit for campaign launches and press links.',
    tags: ['opengraph', 'social', 'swiggy-orange', 'outfit'],
    pinned: false,
    preferredBg: 'dark',
    primaryFormat: 'SVG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-og-svg',
        format: 'SVG',
        mimeType: 'image/svg+xml',
        fileName: 'zerorapid-opengraph-1200x630.svg',
        sizeBytes: ZERORAPID_OG_BANNER_SVG.length,
        inlineContent: ZERORAPID_OG_BANNER_SVG,
        width: 1200,
        height: 630,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-email-signature',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Email Signature Template',
    category: 'template',
    logoVariant: 'na',
    description:
      'Standard HTML email signature using Outfit typography, Swiggy Orange divider, and inline ZeroRapid vector emblem.',
    tags: ['email', 'html', 'signature', 'outfit'],
    pinned: false,
    preferredBg: 'light',
    primaryFormat: 'HTML',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-email-html',
        format: 'HTML',
        mimeType: 'text/html',
        fileName: 'zerorapid-email-signature.html',
        sizeBytes: ZERORAPID_EMAIL_SIGNATURE_HTML.length,
        inlineContent: ZERORAPID_EMAIL_SIGNATURE_HTML,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-editorial-hero',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Agency Hero Photography',
    category: 'photography',
    logoVariant: 'na',
    description: 'Approved 16:9 studio photography for ZeroRapid landing pages, pitch decks, and press stories.',
    tags: ['hero', 'press', 'editorial', '16:9'],
    pinned: false,
    preferredBg: 'light',
    primaryFormat: 'JPG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-hero-jpg',
        format: 'JPG',
        mimeType: 'image/jpeg',
        fileName: 'zerorapid-studio-hero.jpg',
        sizeBytes: 342000,
        externalUrl: '/src/assets/images/brand_editorial_banner_1797005832099.jpg',
        width: 1920,
        height: 1080,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
  {
    id: 'asset-zr-stationery',
    brandId: 'brand-zerorapid',
    title: 'ZeroRapid Stationery & Print Kit',
    category: 'photography',
    logoVariant: 'na',
    description: 'High-resolution print collateral showcase for partner decks and physical brand kits.',
    tags: ['print', 'stationery', 'mockup', '4:3'],
    pinned: false,
    preferredBg: 'light',
    primaryFormat: 'JPG',
    createdAt: '2026-12-11T09:56:00.000Z',
    updatedAt: '2026-12-11T09:56:00.000Z',
    formats: [
      {
        id: 'fmt-zr-stationery-jpg',
        format: 'JPG',
        mimeType: 'image/jpeg',
        fileName: 'zerorapid-stationery-set.jpg',
        sizeBytes: 298000,
        externalUrl: '/src/assets/images/brand_stationery_mockup_1797005832235.jpg',
        width: 1600,
        height: 1200,
        addedAt: '2026-12-11T09:56:00.000Z',
      },
    ],
  },
];
