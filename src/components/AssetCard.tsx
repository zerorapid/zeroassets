import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { BrandAsset } from '../types/brand';
import { slugify } from '../utils/colorUtils';
import {
  getSvgFormat,
  rasterizeSvgToBlob,
  resolveFormatBlob,
  triggerBlobDownload,
} from '../utils/assetExporter';
import { convertSvgToAllCodeFormats, type SvgCodeFormatId } from '../utils/svgToCode';
import {
  AnimatedCodeIcon,
  AnimatedDownloadIcon,
  AnimatedExpandIcon,
} from './AnimatedIcons';
import { AssetPreviewCanvas } from './AssetPreviewCanvas';

interface AssetCardProps {
  asset: BrandAsset;
  onInspect: (asset: BrandAsset) => void;
  brandPrimaryHex?: string;
}

export function AssetCard({ asset, onInspect, brandPrimaryHex }: AssetCardProps) {
  const [downloading, setDownloading] = useState(false);

  const primaryFile = asset.formats[0];
  const svgFmt = getSvgFormat(asset);
  const hasSvg = Boolean(svgFmt?.inlineContent);

  const metaLine = primaryFile?.width && primaryFile?.height
    ? `${primaryFile.format} · ${primaryFile.width}×${primaryFile.height}`
    : primaryFile?.format || 'FILE';

  const handleQuickDownload = async (target: 'original' | 'png2x' | 'webp') => {
    if (!primaryFile || downloading) return;
    setDownloading(true);
    try {
      const slug = slugify(asset.title);
      if (target === 'png2x' && svgFmt?.inlineContent) {
        const pngBlob = await rasterizeSvgToBlob(svgFmt.inlineContent, 1024, 'image/png');
        triggerBlobDownload(pngBlob, `${slug}-1024px.png`);
        toast.success(`Downloaded ${slug}-1024px.png`);
      } else if (target === 'webp' && svgFmt?.inlineContent) {
        const webpBlob = await rasterizeSvgToBlob(svgFmt.inlineContent, 1024, 'image/webp');
        triggerBlobDownload(webpBlob, `${slug}-1024px.webp`);
        toast.success(`Downloaded ${slug}-1024px.webp`);
      } else {
        const blob = await resolveFormatBlob(primaryFile);
        if (blob) {
          triggerBlobDownload(blob, primaryFile.fileName);
          toast.success(`Downloaded ${primaryFile.fileName}`);
        }
      }
    } finally {
      setDownloading(false);
    }
  };

  const handleCopySvgCode = async (formatId: SvgCodeFormatId) => {
    if (!svgFmt?.inlineContent) return;
    const outputs = convertSvgToAllCodeFormats(svgFmt.inlineContent, asset.title);
    const match = outputs.find((o) => o.id === formatId);
    if (!match) return;
    try {
      await navigator.clipboard.writeText(match.code);
      toast.success(`Copied ${match.label}`);
    } catch {
      toast.error('Clipboard access denied');
    }
  };

  return (
    <Card
      onClick={() => onInspect(asset)}
      className="group flex cursor-pointer flex-col gap-0 overflow-hidden rounded-2xl border border-black/[0.06] bg-white py-0 shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(0,0,0,0.05)]"
    >
      <div className="h-52 w-full border-b border-black/[0.05]">
        <AssetPreviewCanvas
          format={primaryFile}
          title={asset.title}
          surface={asset.preferredBg}
          brandBgHex={brandPrimaryHex}
          className="h-full w-full"
        />
      </div>

      <CardContent className="flex items-center justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <h3 className="truncate font-display text-[15px] font-semibold text-[#1D1D1F]">
            {asset.title}
          </h3>
          <p className="mt-0.5 font-mono text-[11px] text-[#6E6E73] tabular-nums">
            {metaLine}
          </p>
        </div>

        <div
          className="flex shrink-0 items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  disabled={downloading}
                  className="h-8 rounded-full border-black/10 bg-[#F5F5F7] px-3 text-xs font-medium text-[#1D1D1F] hover:border-[#FC8019] hover:bg-white hover:text-[#D96200]"
                />
              }
            >
              <AnimatedDownloadIcon busy={downloading} className="h-3 w-3" />
              <span>Export</span>
              <ChevronDown className="h-3 w-3 opacity-60" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-xl p-1.5">
              <DropdownMenuItem onClick={() => handleQuickDownload('original')}>
                <AnimatedDownloadIcon className="h-3.5 w-3.5" />
                <span>Download {primaryFile?.format || 'Original'}</span>
              </DropdownMenuItem>
              {hasSvg && (
                <>
                  <DropdownMenuItem onClick={() => handleQuickDownload('png2x')}>
                    <AnimatedDownloadIcon className="h-3.5 w-3.5" />
                    <span>PNG (1024px)</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleQuickDownload('webp')}>
                    <AnimatedDownloadIcon className="h-3.5 w-3.5" />
                    <span>WebP (1024px)</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleCopySvgCode('tsx')}>
                    <AnimatedCodeIcon className="h-3.5 w-3.5" />
                    <span>Copy React TSX</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleCopySvgCode('svg')}>
                    <AnimatedCodeIcon className="h-3.5 w-3.5" />
                    <span>Copy Clean SVG</span>
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onInspect(asset)}>
                <AnimatedExpandIcon className="h-3.5 w-3.5" />
                <span>Inspect &amp; Code</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}
