import JSZip from 'jszip';
import { getBlob } from '../storage/vaultDb';
import type { AssetFormatFile, BrandAsset, BrandKit } from '../types/brand';
import { formatHsl, formatRgb, slugify } from './colorUtils';
import { convertSvgToAllCodeFormats } from './svgToCode';

export function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function resolveFormatBlob(fmt: AssetFormatFile): Promise<Blob | null> {
  if (fmt.inlineContent !== undefined) {
    return new Blob([fmt.inlineContent], { type: fmt.mimeType || 'text/plain;charset=utf-8' });
  }
  if (fmt.blobKey) {
    const stored = await getBlob(fmt.blobKey);
    if (stored) return stored;
  }
  if (fmt.externalUrl) {
    const res = await fetch(fmt.externalUrl);
    if (res.ok) return await res.blob();
  }
  return null;
}

export async function resolveFormatObjectUrl(fmt: AssetFormatFile): Promise<string | null> {
  if (fmt.externalUrl) return fmt.externalUrl;
  const blob = await resolveFormatBlob(fmt);
  if (!blob) return null;
  return URL.createObjectURL(blob);
}

export function recolorSvgMarkup(svgMarkup: string, hexColor: string): string {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg) return svgMarkup;

    const elements = svg.querySelectorAll('path, circle, rect, polygon, polyline, ellipse, line, text');
    elements.forEach((el) => {
      const fill = el.getAttribute('fill');
      const stroke = el.getAttribute('stroke');
      if (fill && fill !== 'none' && fill !== 'transparent') {
        el.setAttribute('fill', hexColor);
      } else if (!fill && !stroke) {
        el.setAttribute('fill', hexColor);
      }
      if (stroke && stroke !== 'none' && stroke !== 'transparent') {
        el.setAttribute('stroke', hexColor);
      }
    });

    const serializer = new XMLSerializer();
    return serializer.serializeToString(svg);
  } catch {
    return svgMarkup;
  }
}

function getSvgDimensions(svgMarkup: string): { width: number; height: number } {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg) return { width: 512, height: 512 };
    const viewBox = svg.getAttribute('viewBox');
    if (viewBox) {
      const parts = viewBox.trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
        return { width: parts[2], height: parts[3] };
      }
    }
    const w = parseFloat(svg.getAttribute('width') || '512');
    const h = parseFloat(svg.getAttribute('height') || '512');
    return { width: w > 0 ? w : 512, height: h > 0 ? h : 512 };
  } catch {
    return { width: 512, height: 512 };
  }
}

export async function rasterizeSvgToBlob(
  svgMarkup: string,
  targetLongEdgePx: number,
  mimeType: 'image/png' | 'image/webp' | 'image/jpeg',
  backgroundColor?: string
): Promise<Blob> {
  const { width, height } = getSvgDimensions(svgMarkup);
  const aspect = width / height;
  const outWidth = aspect >= 1 ? targetLongEdgePx : Math.round(targetLongEdgePx * aspect);
  const outHeight = aspect >= 1 ? Math.round(targetLongEdgePx / aspect) : targetLongEdgePx;

  // Ensure explicit width/height on svg root for consistent browser canvas rendering
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (svgEl) {
    svgEl.setAttribute('width', String(outWidth));
    svgEl.setAttribute('height', String(outHeight));
  }
  const sizedSvg = svgEl ? new XMLSerializer().serializeToString(svgEl) : svgMarkup;

  const svgBlob = new Blob([sizedSvg], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await loadImage(svgUrl);
    const canvas = document.createElement('canvas');
    canvas.width = outWidth;
    canvas.height = outHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    if (mimeType === 'image/jpeg' || backgroundColor) {
      ctx.fillStyle = backgroundColor || '#FFFFFF';
      ctx.fillRect(0, 0, outWidth, outHeight);
    }

    ctx.drawImage(img, 0, 0, outWidth, outHeight);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to encode raster image'));
        },
        mimeType,
        0.95
      );
    });
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

export async function transcodeRasterBlob(
  sourceBlob: Blob,
  targetMime: 'image/png' | 'image/webp' | 'image/jpeg',
  targetMaxEdgePx?: number,
  backgroundColor?: string
): Promise<Blob> {
  const url = URL.createObjectURL(sourceBlob);
  try {
    const img = await loadImage(url);
    let outW = img.naturalWidth || 1024;
    let outH = img.naturalHeight || 1024;

    if (targetMaxEdgePx && targetMaxEdgePx > 0) {
      const ratio = outW / outH;
      if (outW >= outH) {
        outW = targetMaxEdgePx;
        outH = Math.max(1, Math.round(targetMaxEdgePx / ratio));
      } else {
        outH = targetMaxEdgePx;
        outW = Math.max(1, Math.round(targetMaxEdgePx * ratio));
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    if (targetMime === 'image/jpeg' || backgroundColor) {
      ctx.fillStyle = backgroundColor || '#FFFFFF';
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.drawImage(img, 0, 0, outW, outH);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to transcode raster asset'));
        },
        targetMime,
        0.94
      );
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export function getSvgFormat(asset: BrandAsset): AssetFormatFile | undefined {
  return asset.formats.find((f) => f.format.toUpperCase() === 'SVG');
}

export function getRasterFormat(asset: BrandAsset): AssetFormatFile | undefined {
  return asset.formats.find((f) => ['PNG', 'JPG', 'JPEG', 'WEBP'].includes(f.format.toUpperCase()));
}

export function generateTokensCss(brand: BrandKit): string {
  const lines: string[] = [
    `/* ${brand.name} — Design Tokens (CSS Variables) */`,
    `/* Generated by ZeroAssets · ${new Date().toISOString().slice(0, 10)} */`,
    `:root {`,
    `  /* Brand Color Palette */`,
  ];

  brand.styleGuide.colors.forEach((c) => {
    lines.push(`  --${c.tokenName}: ${c.hex}; /* ${c.name} */`);
  });

  lines.push('');
  lines.push(`  /* Typography Families */`);
  brand.styleGuide.typography.forEach((t) => {
    const slug = slugify(t.role);
    lines.push(`  --font-${slug}: "${t.fontFamily}", sans-serif;`);
    lines.push(`  --text-${slug}-size: ${t.sizePx}px;`);
    lines.push(`  --text-${slug}-lh: ${t.lineHeight};`);
  });

  lines.push('');
  lines.push(`  /* Layout & Geometry */`);
  lines.push(`  --space-unit: ${brand.styleGuide.spacingBasePx}px;`);
  lines.push(`  --radius-base: ${brand.styleGuide.borderRadiusPx}px;`);
  lines.push(`}`);
  return lines.join('\n');
}

export function generateTailwindThemeCss(brand: BrandKit): string {
  const lines: string[] = [
    `/* ${brand.name} — Tailwind v4 @theme Tokens */`,
    `@theme {`,
  ];
  brand.styleGuide.colors.forEach((c) => {
    lines.push(`  --color-${c.tokenName}: ${c.hex};`);
  });
  brand.styleGuide.typography.slice(0, 3).forEach((t) => {
    lines.push(`  --font-${slugify(t.role)}: "${t.fontFamily}", sans-serif;`);
  });
  lines.push(`  --radius-brand: ${brand.styleGuide.borderRadiusPx}px;`);
  lines.push(`}`);
  return lines.join('\n');
}

export function generateTokensJson(brand: BrandKit): string {
  const colors: Record<string, { value: string; rgb: string; hsl: string; role: string; usage: string }> = {};
  brand.styleGuide.colors.forEach((c) => {
    colors[c.tokenName] = {
      value: c.hex,
      rgb: formatRgb(c.hex),
      hsl: formatHsl(c.hex),
      role: c.role,
      usage: c.usage,
    };
  });

  const typography: Record<
    string,
    { fontFamily: string; weight: string; fontSize: string; lineHeight: number; letterSpacing: string }
  > = {};
  brand.styleGuide.typography.forEach((t) => {
    typography[slugify(t.role)] = {
      fontFamily: t.fontFamily,
      weight: t.weight,
      fontSize: `${t.sizePx}px`,
      lineHeight: t.lineHeight,
      letterSpacing: t.letterSpacing,
    };
  });

  return JSON.stringify(
    {
      brand: brand.name,
      version: brand.versionLabel,
      updatedAt: brand.updatedAt,
      colors,
      typography,
      spacing: {
        baseUnitPx: brand.styleGuide.spacingBasePx,
        borderRadiusPx: brand.styleGuide.borderRadiusPx,
      },
    },
    null,
    2
  );
}

export function generateStyleGuideMarkdown(brand: BrandKit): string {
  const { styleGuide } = brand;
  const lines: string[] = [
    `# ${brand.name} — Brand Style Guide (${brand.versionLabel})`,
    '',
    `> ${styleGuide.tagline}`,
    '',
    `## Brand Mission`,
    styleGuide.mission,
    '',
    `## Voice & Tone`,
    ...styleGuide.voicePillars.map((v) => `- **${v.title}**: ${v.description}`),
    '',
    `## Logo Specifications`,
    `- **Clearspace**: ${styleGuide.clearspaceRule}`,
    `- **Minimum Digital Size**: ${styleGuide.minDigitalWidthPx}px width`,
    `- **Minimum Print Size**: ${styleGuide.minPrintWidthMm}mm width`,
    '',
    `## Color Palette`,
    `| Name | Token | HEX | RGB | HSL | Usage |`,
    `| :--- | :--- | :--- | :--- | :--- | :--- |`,
    ...styleGuide.colors.map(
      (c) =>
        `| ${c.name} | \`--${c.tokenName}\` | \`${c.hex}\` | \`${formatRgb(c.hex)}\` | \`${formatHsl(c.hex)}\` | ${c.usage} |`
    ),
    '',
    `## Typography Scale`,
    ...styleGuide.typography.map(
      (t) =>
        `- **${t.role}**: ${t.fontFamily} · Weight ${t.weight} · ${t.sizePx}px / ${t.lineHeight} · Tracking ${t.letterSpacing}`
    ),
    '',
    `## Usage Guidelines`,
    ...styleGuide.guidelines.map(
      (g) => `- [${g.type === 'do' ? 'DO' : 'DON’T'}] **${g.title}**: ${g.description}`
    ),
  ];
  return lines.join('\n');
}

export async function downloadSingleAssetAllFormatsZip(
  asset: BrandAsset,
  brand: BrandKit,
  overrideHex?: string
): Promise<void> {
  const zip = new JSZip();
  const slug = slugify(asset.title);

  // Include all natively stored formats
  for (const fmt of asset.formats) {
    const blob = await resolveFormatBlob(fmt);
    if (blob) {
      zip.file(`original/${fmt.fileName}`, blob);
    }
  }

  // If SVG exists, generate vector & raster variants
  const svgFmt = getSvgFormat(asset);
  if (svgFmt?.inlineContent) {
    const svgText = overrideHex
      ? recolorSvgMarkup(svgFmt.inlineContent, overrideHex)
      : svgFmt.inlineContent;
    zip.file(`vector/${slug}.svg`, svgText);
    zip.file(`png/${slug}-512px-1x.png`, await rasterizeSvgToBlob(svgText, 512, 'image/png'));
    zip.file(`png/${slug}-1024px-2x.png`, await rasterizeSvgToBlob(svgText, 1024, 'image/png'));
    zip.file(`png/${slug}-2048px-4x.png`, await rasterizeSvgToBlob(svgText, 2048, 'image/png'));
    zip.file(`webp/${slug}-1024px.webp`, await rasterizeSvgToBlob(svgText, 1024, 'image/webp'));
    zip.file(`jpg/${slug}-1024px-white.jpg`, await rasterizeSvgToBlob(svgText, 1024, 'image/jpeg', '#FFFFFF'));
    const codeOutputs = convertSvgToAllCodeFormats(svgText, asset.title);
    for (const out of codeOutputs) {
      zip.file(`code/${out.fileName}`, out.code);
    }
  } else {
    // If raster exists, generate multi-format web & resized copies
    const rasterFmt = getRasterFormat(asset);
    if (rasterFmt) {
      const sourceBlob = await resolveFormatBlob(rasterFmt);
      if (sourceBlob) {
        zip.file(`png/${slug}.png`, await transcodeRasterBlob(sourceBlob, 'image/png'));
        zip.file(`webp/${slug}-1200px.webp`, await transcodeRasterBlob(sourceBlob, 'image/webp', 1200));
        zip.file(`jpg/${slug}-1200px.jpg`, await transcodeRasterBlob(sourceBlob, 'image/jpeg', 1200, '#FFFFFF'));
      }
    }
  }

  zip.file(
    'README.txt',
    `${brand.name} — Asset Package: ${asset.title}\nCategory: ${asset.category}\nDescription: ${asset.description}\nExported from ZeroAssets\n`
  );

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(zipBlob, `${brand.slug}-${slug}-formats.zip`);
}

export async function downloadBrandPressKitZip(
  brand: BrandKit,
  assets: BrandAsset[]
): Promise<void> {
  const zip = new JSZip();
  const root = zip.folder(`${brand.slug}-brand-kit`)!;

  // Add style guide & tokens
  root.file('STYLE_GUIDE.md', generateStyleGuideMarkdown(brand));
  const tokensFolder = root.folder('design-tokens')!;
  tokensFolder.file('tokens.css', generateTokensCss(brand));
  tokensFolder.file('tailwind-theme.css', generateTailwindThemeCss(brand));
  tokensFolder.file('tokens.json', generateTokensJson(brand));

  // Add all assets
  for (const asset of assets) {
    const assetSlug = slugify(asset.title);
    const folder = root.folder(`assets/${asset.category}/${assetSlug}`)!;

    for (const fmt of asset.formats) {
      const blob = await resolveFormatBlob(fmt);
      if (blob) {
        folder.file(fmt.fileName, blob);
      }
    }

    const svgFmt = getSvgFormat(asset);
    if (svgFmt?.inlineContent) {
      folder.file(`${assetSlug}-1024px.png`, await rasterizeSvgToBlob(svgFmt.inlineContent, 1024, 'image/png'));
      folder.file(`${assetSlug}-2048px.png`, await rasterizeSvgToBlob(svgFmt.inlineContent, 2048, 'image/png'));
      folder.file(`${assetSlug}-1024px.webp`, await rasterizeSvgToBlob(svgFmt.inlineContent, 1024, 'image/webp'));
      const codeOutputs = convertSvgToAllCodeFormats(svgFmt.inlineContent, asset.title);
      for (const out of codeOutputs) {
        folder.file(`code/${out.fileName}`, out.code);
      }
    }
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(zipBlob, `${brand.slug}-complete-brand-kit.zip`);
}
