export type AssetCategory =
  | 'logo'
  | 'icon'
  | 'social'
  | 'photography'
  | 'document'
  | 'typography'
  | 'template'
  | 'other';

export type LogoVariantType =
  | 'primary'
  | 'icon-mark'
  | 'wordmark'
  | 'monochrome'
  | 'badge'
  | 'na';

export type PreviewSurface = 'light' | 'dark' | 'checker-light' | 'checker-dark' | 'brand';

export interface AssetFormatFile {
  id: string;
  format: string; // e.g. 'SVG', 'PNG', 'JPG', 'WEBP', 'PDF', 'EPS', 'AI', 'ZIP', 'WOFF2', 'HTML'
  mimeType: string;
  fileName: string;
  sizeBytes: number;
  blobKey?: string; // Reference into IndexedDB blobs store
  inlineContent?: string; // For SVG/HTML/JSON/CSS text stored directly
  externalUrl?: string; // For bundled local static assets (e.g. /src/assets/images/...)
  width?: number;
  height?: number;
  addedAt: string;
}

export interface BrandAsset {
  id: string;
  brandId: string;
  title: string;
  category: AssetCategory;
  logoVariant: LogoVariantType;
  description: string;
  tags: string[];
  pinned: boolean;
  preferredBg: PreviewSurface;
  primaryFormat: string;
  formats: AssetFormatFile[];
  createdAt: string;
  updatedAt: string;
}

export interface ColorToken {
  id: string;
  name: string;
  role: 'primary' | 'secondary' | 'neutral' | 'semantic';
  hex: string;
  tokenName: string;
  usage: string;
}

export interface TypographySpec {
  id: string;
  role: string; // e.g. 'Display Hero', 'Section Heading', 'Body Copy', 'Data / Code'
  fontFamily: string;
  weight: string;
  sizePx: number;
  lineHeight: number;
  letterSpacing: string;
  sampleText: string;
}

export interface BrandGuideline {
  id: string;
  type: 'do' | 'dont';
  title: string;
  description: string;
}

export interface StyleGuideConfig {
  tagline: string;
  mission: string;
  voicePillars: { id: string; title: string; description: string }[];
  clearspaceRule: string;
  minDigitalWidthPx: number;
  minPrintWidthMm: number;
  colors: ColorToken[];
  typography: TypographySpec[];
  guidelines: BrandGuideline[];
  spacingBasePx: number;
  borderRadiusPx: number;
}

export interface BrandKit {
  id: string;
  name: string;
  slug: string;
  industry: string;
  versionLabel: string;
  updatedAt: string;
  styleGuide: StyleGuideConfig;
}

export interface VaultBackupPayload {
  schemaVersion: number;
  exportedAt: string;
  brands: BrandKit[];
  assets: BrandAsset[];
  blobs: Record<string, { mimeType: string; base64: string }>;
}
