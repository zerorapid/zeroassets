import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { BrandAsset, BrandKit } from '../types/brand';
import {
  downloadBrandPressKitZip,
  generateTailwindThemeCss,
  generateTokensCss,
  generateTokensJson,
  triggerBlobDownload,
} from '../utils/assetExporter';
import {
  AnimatedArchiveIcon,
  AnimatedCodeIcon,
  AnimatedCopyCheckIcon,
  AnimatedDownloadIcon,
} from './AnimatedIcons';

interface TokensAndBackupViewProps {
  brand: BrandKit;
  brandAssets: BrandAsset[];
}

type TokenFormat = 'css' | 'tailwind' | 'json';

export function TokensAndBackupView({
  brand,
  brandAssets,
}: TokensAndBackupViewProps) {
  const [tokenTab, setTokenTab] = useState<TokenFormat>('css');
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const codeContent =
    tokenTab === 'css'
      ? generateTokensCss(brand)
      : tokenTab === 'tailwind'
        ? generateTailwindThemeCss(brand)
        : generateTokensJson(brand);

  const fileName =
    tokenTab === 'css'
      ? `${brand.slug}-tokens.css`
      : tokenTab === 'tailwind'
        ? `${brand.slug}-tailwind-theme.css`
        : `${brand.slug}-tokens.json`;

  const handleCopyTokens = async () => {
    try {
      await navigator.clipboard.writeText(codeContent);
      setCopied(true);
      toast.success('Copied design tokens');
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Clipboard access denied');
    }
  };

  const handleDownloadPressKit = async () => {
    setBusy(true);
    try {
      await downloadBrandPressKitZip(brand, brandAssets);
      toast.success(`Downloaded ${brand.slug}-complete-brand-kit.zip`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-10 pb-16">
      <div className="border-b border-black/[0.06] pb-8">
        <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl">
          Design Tokens
        </h1>
        <p className="mt-2 text-[15px] text-[#6E6E73]">
          CSS variables, Tailwind theme tokens, and the complete ZeroRapid press kit.
        </p>
      </div>

      {/* Design Tokens */}
      <Card className="gap-0 overflow-hidden rounded-2xl border border-black/[0.06] bg-white py-0 shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] px-6 py-4">
          <Tabs value={tokenTab} onValueChange={(v) => setTokenTab(v as TokenFormat)}>
            <TabsList className="h-9 rounded-xl bg-[#F5F5F7] p-1">
              <TabsTrigger value="css" className="gap-1.5 rounded-lg px-3.5 text-xs">
                <AnimatedCodeIcon active={tokenTab === 'css'} className="h-3.5 w-3.5" />
                <span>CSS</span>
              </TabsTrigger>
              <TabsTrigger value="tailwind" className="gap-1.5 rounded-lg px-3.5 text-xs">
                <AnimatedCodeIcon active={tokenTab === 'tailwind'} className="h-3.5 w-3.5" />
                <span>Tailwind</span>
              </TabsTrigger>
              <TabsTrigger value="json" className="gap-1.5 rounded-lg px-3.5 text-xs">
                <AnimatedCodeIcon active={tokenTab === 'json'} className="h-3.5 w-3.5" />
                <span>JSON</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyTokens}
              className="rounded-full px-4"
            >
              <AnimatedCopyCheckIcon
                copied={copied}
                className={`h-3.5 w-3.5 ${copied ? 'text-[#16A34A]' : ''}`}
              />
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() =>
                triggerBlobDownload(
                  new Blob([codeContent], { type: 'text/plain;charset=utf-8' }),
                  fileName
                )
              }
              className="rounded-full bg-[#1D1D1F] px-4 text-white hover:bg-[#FC8019]"
            >
              <AnimatedDownloadIcon className="h-3.5 w-3.5" />
              <span>Download</span>
            </Button>
          </div>
        </div>

        <ScrollArea className="h-96 bg-[#1D1D1F]">
          <pre className="p-6 font-mono text-xs leading-relaxed text-[#E2E8F0]">
            <code>{codeContent}</code>
          </pre>
        </ScrollArea>
      </Card>

      {/* Press Kit Bar */}
      <Card className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-black/[0.06] bg-white p-7 shadow-none sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#1D1D1F]">
            Complete Brand Kit (.zip)
          </h2>
          <p className="mt-1 text-[13px] text-[#6E6E73]">
            All {brandAssets.length} standard assets, SVG code exports, design tokens, and style guide.
          </p>
        </div>

        <Button
          type="button"
          disabled={busy}
          onClick={handleDownloadPressKit}
          className="shrink-0 rounded-full bg-[#FC8019] px-5 text-white hover:bg-[#E06B0B]"
        >
          <AnimatedArchiveIcon busy={busy} className="h-3.5 w-3.5" />
          <span>{busy ? 'Packaging...' : 'Download Press Kit'}</span>
        </Button>
      </Card>
    </div>
  );
}
