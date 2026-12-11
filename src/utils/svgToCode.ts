import JSZip from 'jszip';
import { triggerBlobDownload } from './assetExporter';
import { slugify } from './colorUtils';

export type SvgCodeFormatId =
  | 'svg'
  | 'tsx'
  | 'jsx'
  | 'vue'
  | 'html'
  | 'css'
  | 'datauri'
  | 'module';

export interface SvgCodeOutput {
  id: SvgCodeFormatId;
  label: string;
  extension: string;
  fileName: string;
  description: string;
  code: string;
}

function toPascalCase(input: string): string {
  const cleaned = input
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
  if (!cleaned) return 'BrandLogo';
  return /^\d/.test(cleaned) ? `Logo${cleaned}` : cleaned;
}

const SVG_TO_JSX_ATTR_MAP: Record<string, string> = {
  class: 'className',
  'clip-path': 'clipPath',
  'clip-rule': 'clipRule',
  'fill-opacity': 'fillOpacity',
  'fill-rule': 'fillRule',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'font-weight': 'fontWeight',
  'letter-spacing': 'letterSpacing',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-opacity': 'strokeOpacity',
  'stroke-width': 'strokeWidth',
  'text-anchor': 'textAnchor',
  'xmlns:xlink': 'xmlnsXlink',
  'xlink:href': 'xlinkHref',
};

function stripXmlDeclaration(rawSvg: string): string {
  return rawSvg.replace(/<\?xml[\s\S]*?\?>\s*/i, '').trim();
}

function formatXmlPretty(rawSvg: string): string {
  const trimmed = stripXmlDeclaration(rawSvg);
  let formatted = '';
  let indent = 0;
  const tokens = trimmed.replace(/>\s*</g, '><').split(/(<[^>]+>)/g).filter(Boolean);

  for (const token of tokens) {
    if (token.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      formatted += `${'  '.repeat(indent)}${token}\n`;
    } else if (token.startsWith('<') && !token.endsWith('/>') && !token.startsWith('<?')) {
      formatted += `${'  '.repeat(indent)}${token}\n`;
      if (!token.includes('</')) {
        indent += 1;
      }
    } else {
      formatted += `${'  '.repeat(indent)}${token}\n`;
    }
  }
  return formatted.trim();
}

function convertSvgToJsxBody(rawSvg: string): string {
  let jsx = formatXmlPretty(rawSvg);
  for (const [htmlAttr, jsxAttr] of Object.entries(SVG_TO_JSX_ATTR_MAP)) {
    const regex = new RegExp(`\\b${htmlAttr}=`, 'g');
    jsx = jsx.replace(regex, `${jsxAttr}=`);
  }
  // Spread props on opening <svg ...>
  jsx = jsx.replace(/<svg\b([^>]*)>/, '<svg$1 {...props}>');
  return jsx
    .split('\n')
    .map((line) => `    ${line}`)
    .join('\n');
}

function encodeSvgDataUri(rawSvg: string): string {
  const compact = stripXmlDeclaration(rawSvg).replace(/\s+/g, ' ').trim();
  const encoded = encodeURIComponent(compact)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `data:image/svg+xml,${encoded}`;
}

function encodeSvgBase64Uri(rawSvg: string): string {
  const bytes = new TextEncoder().encode(stripXmlDeclaration(rawSvg));
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return `data:image/svg+xml;base64,${btoa(bin)}`;
}

export function convertSvgToAllCodeFormats(rawSvg: string, assetTitle: string): SvgCodeOutput[] {
  const slug = slugify(assetTitle);
  const componentName = toPascalCase(assetTitle);
  const prettySvg = formatXmlPretty(rawSvg);
  const jsxBody = convertSvgToJsxBody(rawSvg);
  const urlEncodedUri = encodeSvgDataUri(rawSvg);
  const base64Uri = encodeSvgBase64Uri(rawSvg);

  const tsxCode = `import type { SVGProps } from 'react';

export function ${componentName}(props: SVGProps<SVGSVGElement>) {
  return (
${jsxBody}
  );
}
`;

  const jsxCode = `export function ${componentName}(props) {
  return (
${jsxBody}
  );
}
`;

  const vueCode = `<script setup lang="ts">
// ${assetTitle} — Vue 3 Single File Component
</script>

<template>
${prettySvg
  .split('\n')
  .map((l) => `  ${l}`)
  .join('\n')}
</template>
`;

  const htmlCode = `<!-- Inline SVG -->
${prettySvg}

<!-- Or as an <img> Data URI -->
<img src="${urlEncodedUri}" alt="${assetTitle}" />`;

  const cssCode = `/* ${assetTitle} — CSS Background & Mask Utilities */
.${slug}-bg {
  background-image: url("${urlEncodedUri}");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}

.${slug}-mask {
  background-color: currentColor;
  mask-image: url("${urlEncodedUri}");
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
}`;

  const moduleCode = `// ${assetTitle} — TypeScript / ESM Export
export const ${componentName}Svg = ${JSON.stringify(prettySvg)};

export const ${componentName}DataUri = ${JSON.stringify(base64Uri)};
`;

  return [
    {
      id: 'tsx',
      label: 'React TSX',
      extension: 'tsx',
      fileName: `${componentName}.tsx`,
      description: 'Typed React / Next.js component with SVGProps',
      code: tsxCode,
    },
    {
      id: 'jsx',
      label: 'React JSX',
      extension: 'jsx',
      fileName: `${componentName}.jsx`,
      description: 'JavaScript React component with JSX attributes',
      code: jsxCode,
    },
    {
      id: 'svg',
      label: 'Clean SVG',
      extension: 'svg',
      fileName: `${slug}.svg`,
      description: 'Formatted, portable standalone vector markup',
      code: prettySvg,
    },
    {
      id: 'vue',
      label: 'Vue 3 SFC',
      extension: 'vue',
      fileName: `${componentName}.vue`,
      description: 'Vue 3 Single File Component template',
      code: vueCode,
    },
    {
      id: 'html',
      label: 'HTML Snippet',
      extension: 'html',
      fileName: `${slug}.html`,
      description: 'Inline SVG and img tag snippet',
      code: htmlCode,
    },
    {
      id: 'css',
      label: 'CSS URL / Mask',
      extension: 'css',
      fileName: `${slug}.css`,
      description: 'CSS background-image and currentColor mask classes',
      code: cssCode,
    },
    {
      id: 'datauri',
      label: 'Base64 Data URI',
      extension: 'txt',
      fileName: `${slug}-data-uri.txt`,
      description: 'Self-contained Base64 Data URL for CSS or img src',
      code: base64Uri,
    },
    {
      id: 'module',
      label: 'TS / JSON Module',
      extension: 'ts',
      fileName: `${slug}.svg.ts`,
      description: 'Importable string & Data URI constants',
      code: moduleCode,
    },
  ];
}

export async function downloadAllSvgCodeZip(rawSvg: string, assetTitle: string): Promise<void> {
  const zip = new JSZip();
  const slug = slugify(assetTitle);
  const outputs = convertSvgToAllCodeFormats(rawSvg, assetTitle);
  for (const out of outputs) {
    zip.file(out.fileName, out.code);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, `${slug}-svg-code-pack.zip`);
}
