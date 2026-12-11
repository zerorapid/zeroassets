import { X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toggle } from '@/components/ui/toggle';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ColorPicker } from '@/src/components/ui/color-picker';
import type { BrandAsset, BrandKit, PreviewSurface } from '../types/brand';
import { formatBytes, slugify } from '../utils/colorUtils';
import {
  downloadSingleAssetAllFormatsZip,
  getRasterFormat,
  getSvgFormat,
  rasterizeSvgToBlob,
  recolorSvgMarkup,
  resolveFormatBlob,
  transcodeRasterBlob,
  triggerBlobDownload,
} from '../utils/assetExporter';
import {
  convertSvgToAllCodeFormats,
  downloadAllSvgCodeZip,
  type SvgCodeFormatId,
} from '../utils/svgToCode';
import {
  AnimatedArchiveIcon,
  AnimatedCodeIcon,
  AnimatedCopyCheckIcon,
  AnimatedDownloadIcon,
  AnimatedGridIcon,
} from './AnimatedIcons';
import { AssetPreviewCanvas } from './AssetPreviewCanvas';

interface AssetInspectorModalProps {
  asset: BrandAsset;
  brand: BrandKit;
  onClose: () => void;
}

const SURFACE_OPTIONS: { id: PreviewSurface; label: string }[] = [
  { id: 'checker-light', label: 'Grid' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'brand', label: 'Orange' },
];

export function AssetInspectorModal({
  asset,
  brand,
  onClose,
}: AssetInspectorModalProps) {
  const [surface, setSurface] = useState<PreviewSurface>(asset.preferredBg || 'checker-light');
  const [showClearspace, setShowClearspace] = useState(asset.category === 'logo');
  const [recolorHex, setRecolorHex] = useState<string>('');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [rightTab, setRightTab] = useState<'export' | 'code'>('export');
  const [selectedCodeFormat, setSelectedCodeFormat] = useState<SvgCodeFormatId>('tsx');

  const svgFmt = getSvgFormat(asset);
  const rasterFmt = getRasterFormat(asset);
  const primaryFmt = asset.formats[0];
  const slug = slugify(asset.title);

  const brandPrimaryHex = '#FC8019';

  const activeSvg = useMemo(() => {
    if (!svgFmt?.inlineContent) return null;
    return recolorHex ? recolorSvgMarkup(svgFmt.inlineContent, recolorHex) : svgFmt.inlineContent;
  }, [svgFmt?.inlineContent, recolorHex]);

  const svgCodeOutputs = useMemo(() => {
    if (!activeSvg) return [];
    return convertSvgToAllCodeFormats(activeSvg, asset.title);
  }, [activeSvg, asset.title]);

  const activeCodeOutput = useMemo(
    () => svgCodeOutputs.find((o) => o.id === selectedCodeFormat) || svgCodeOutputs[0] || null,
    [svgCodeOutputs, selectedCodeFormat]
  );

  const copyText = async (key: string, value: string, toastLabel?: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      toast.success(toastLabel ? `Copied ${toastLabel}` : 'Copied');
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      toast.error('Clipboard access denied');
    }
  };

  const handleSvgExport = async (
    kind: 'svg' | 'png2x' | 'png4x' | 'webp' | 'jpg'
  ) => {
    if (!activeSvg) return;
    setBusyAction(kind);
    try {
      if (kind === 'svg') {
        const name = `${slug}${recolorHex ? `-${recolorHex.slice(1).toLowerCase()}` : ''}.svg`;
        triggerBlobDownload(new Blob([activeSvg], { type: 'image/svg+xml;charset=utf-8' }), name);
        toast.success(`Downloaded ${name}`);
      } else if (kind === 'png2x') {
        triggerBlobDownload(await rasterizeSvgToBlob(activeSvg, 1024, 'image/png'), `${slug}-1024px.png`);
        toast.success(`Downloaded ${slug}-1024px.png`);
      } else if (kind === 'png4x') {
        triggerBlobDownload(await rasterizeSvgToBlob(activeSvg, 2048, 'image/png'), `${slug}-2048px.png`);
        toast.success(`Downloaded ${slug}-2048px.png`);
      } else if (kind === 'webp') {
        triggerBlobDownload(await rasterizeSvgToBlob(activeSvg, 1024, 'image/webp'), `${slug}-1024px.webp`);
        toast.success(`Downloaded ${slug}-1024px.webp`);
      } else if (kind === 'jpg') {
        triggerBlobDownload(
          await rasterizeSvgToBlob(activeSvg, 1024, 'image/jpeg', '#FFFFFF'),
          `${slug}-1024px.jpg`
        );
        toast.success(`Downloaded ${slug}-1024px.jpg`);
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleRasterExport = async (target: 'original' | 'png' | 'webp' | 'jpg') => {
    if (!rasterFmt) return;
    setBusyAction(target);
    try {
      const source = await resolveFormatBlob(rasterFmt);
      if (!source) return;
      if (target === 'original') {
        triggerBlobDownload(source, rasterFmt.fileName);
        toast.success(`Downloaded ${rasterFmt.fileName}`);
      } else if (target === 'png') {
        triggerBlobDownload(await transcodeRasterBlob(source, 'image/png'), `${slug}.png`);
        toast.success(`Downloaded ${slug}.png`);
      } else if (target === 'webp') {
        triggerBlobDownload(await transcodeRasterBlob(source, 'image/webp'), `${slug}.webp`);
        toast.success(`Downloaded ${slug}.webp`);
      } else if (target === 'jpg') {
        triggerBlobDownload(
          await transcodeRasterBlob(source, 'image/jpeg', undefined, '#FFFFFF'),
          `${slug}.jpg`
        );
        toast.success(`Downloaded ${slug}.jpg`);
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleDownloadAllZip = async () => {
    setBusyAction('zip');
    try {
      await downloadSingleAssetAllFormatsZip(asset, brand, recolorHex || undefined);
      toast.success('Downloaded asset package (.zip)');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDownloadAllCodeZip = async () => {
    if (!activeSvg) return;
    setBusyAction('codezip');
    try {
      await downloadAllSvgCodeZip(activeSvg, asset.title);
      toast.success(`Downloaded ${slug}-svg-code-pack.zip`);
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[90vh] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-4xl"
      >
        {/* Quiet Top Header */}
        <div className="flex items-center justify-between gap-4 border-b border-black/[0.06] px-7 py-5">
          <div className="min-w-0">
            <DialogTitle className="truncate font-display text-lg font-semibold text-[#1D1D1F]">
              {asset.title}
            </DialogTitle>
            <p className="mt-0.5 font-mono text-[11px] text-[#6E6E73]">
              {primaryFmt?.format || 'FILE'}
              {primaryFmt?.width && primaryFmt?.height
                ? ` · ${primaryFmt.width}×${primaryFmt.height}`
                : ''}
              {` · ${formatBytes(primaryFmt?.sizeBytes || 0)}`}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={handleDownloadAllZip}
              disabled={busyAction === 'zip'}
              className="rounded-full bg-[#FC8019] px-4 text-white hover:bg-[#E06B0B]"
            >
              <AnimatedArchiveIcon busy={busyAction === 'zip'} className="h-3.5 w-3.5" />
              <span>{busyAction === 'zip' ? 'Packaging...' : 'Download .zip'}</span>
            </Button>

            <DialogClose
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Close"
                  className="rounded-full text-[#6E6E73] hover:text-[#1D1D1F]"
                />
              }
            >
              <X className="h-4 w-4" />
            </DialogClose>
          </div>
        </div>

        {/* Body Split */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Left Preview Stage */}
          <div className="flex flex-col border-b border-black/[0.06] bg-[#F5F5F7]/70 p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <Tabs value={surface} onValueChange={(v) => setSurface(v as PreviewSurface)}>
                <TabsList className="h-8 rounded-xl bg-black/[0.06] p-0.5">
                  {SURFACE_OPTIONS.map((opt) => (
                    <TabsTrigger
                      key={opt.id}
                      value={opt.id}
                      className="rounded-lg px-2.5 text-[11px]"
                    >
                      {opt.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              {asset.category === 'logo' && (
                <Toggle
                  variant="outline"
                  size="sm"
                  pressed={showClearspace}
                  onPressedChange={setShowClearspace}
                  className={`h-8 rounded-xl bg-white px-2.5 text-[11px] ${
                    showClearspace
                      ? 'border-[#FC8019] bg-[#FC8019]/10 text-[#D96200] hover:bg-[#FC8019]/15'
                      : 'border-black/10 text-[#6E6E73]'
                  }`}
                >
                  <AnimatedGridIcon active={showClearspace} className="h-3 w-3" />
                  <span>Clearspace</span>
                </Toggle>
              )}
            </div>

            <div className="flex min-h-[260px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-black/[0.08]">
              <AssetPreviewCanvas
                format={primaryFmt}
                title={asset.title}
                surface={surface}
                brandBgHex={brandPrimaryHex}
                recolorHex={recolorHex || undefined}
                showClearspace={showClearspace}
                className="h-full min-h-[260px] w-full"
              />
            </div>

            {/* Vector Color Override */}
            {activeSvg && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-white px-4 py-2.5">
                <span className="text-xs font-medium text-[#6E6E73]">Color</span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant={recolorHex === '' ? 'secondary' : 'outline'}
                    size="xs"
                    onClick={() => setRecolorHex('')}
                    className={`h-7 rounded-lg px-2.5 text-[11px] ${
                      recolorHex === ''
                        ? 'border border-[#FC8019]/40 bg-[#FC8019]/10 text-[#B84E00]'
                        : ''
                    }`}
                  >
                    Default
                  </Button>
                  {brand.styleGuide.colors.slice(0, 3).map((c) => (
                    <Tooltip key={c.id}>
                      <TooltipTrigger
                        render={
                          <button
                            type="button"
                            onClick={() => setRecolorHex(c.hex)}
                            aria-label={`${c.name} (${c.hex})`}
                            style={{ backgroundColor: c.hex }}
                            className={`h-6 w-6 rounded-full border transition-transform hover:scale-105 ${
                              recolorHex === c.hex
                                ? 'ring-2 ring-[#FC8019] ring-offset-1 border-black/20'
                                : 'border-black/15'
                            }`}
                          />
                        }
                      />
                      <TooltipContent>{c.name}</TooltipContent>
                    </Tooltip>
                  ))}
                  <ColorPicker
                    value={recolorHex || brandPrimaryHex}
                    onChange={setRecolorHex}
                    presets={brand.styleGuide.colors.slice(0, 5).map((c) => c.hex)}
                    label="Custom"
                    className="h-7 rounded-lg px-2.5 text-[11px]"
                  />
                </div>
              </div>
            )}

            <p className="mt-4 text-xs leading-relaxed text-[#6E6E73]">{asset.description}</p>
          </div>

          {/* Right Format Exporter & SVG-to-Code */}
          <div className="flex flex-col justify-between p-6 lg:col-span-5">
            <Tabs
              value={rightTab}
              onValueChange={(v) => setRightTab(v as 'export' | 'code')}
              className="flex flex-1 flex-col"
            >
              <TabsList className="grid h-9 w-full grid-cols-2 rounded-xl bg-[#F5F5F7] p-1">
                <TabsTrigger value="export" className="gap-1.5 rounded-lg text-xs">
                  <AnimatedDownloadIcon className="h-3.5 w-3.5" />
                  <span>Files</span>
                </TabsTrigger>
                <TabsTrigger value="code" className="gap-1.5 rounded-lg text-xs">
                  <AnimatedCodeIcon active={rightTab === 'code'} className="h-3.5 w-3.5" />
                  <span>SVG to Code</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="export" className="mt-5 flex-1 space-y-3">
                {activeSvg ? (
                  <div className="grid grid-cols-1 gap-2">
                    {(
                      [
                        { id: 'svg', label: 'Vector SVG', sub: 'Infinite scale' },
                        { id: 'png2x', label: 'PNG (1024px)', sub: 'Transparent web' },
                        { id: 'png4x', label: 'PNG Hi-Res (2048px)', sub: 'Print & decks' },
                        { id: 'webp', label: 'WebP (1024px)', sub: 'Lightweight web' },
                        { id: 'jpg', label: 'JPEG (1024px)', sub: 'White background' },
                      ] as const
                    ).map((item) => (
                      <Button
                        key={item.id}
                        type="button"
                        variant="outline"
                        disabled={busyAction !== null}
                        onClick={() => handleSvgExport(item.id)}
                        className="h-auto justify-between rounded-xl border-black/10 px-4 py-3 text-left hover:border-[#FC8019] hover:bg-[#F5F5F7]"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#1D1D1F]">{item.label}</div>
                          <div className="text-[11px] font-normal text-[#6E6E73]">{item.sub}</div>
                        </div>
                        <AnimatedDownloadIcon
                          busy={busyAction === item.id}
                          className="h-3.5 w-3.5 text-[#6E6E73]"
                        />
                      </Button>
                    ))}

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => copyText('svg', activeSvg, 'SVG')}
                      className="h-auto justify-between rounded-xl border-black/10 px-4 py-3 text-left hover:border-[#FC8019] hover:bg-[#F5F5F7]"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#1D1D1F]">
                          {copiedKey === 'svg' ? 'Copied SVG' : 'Copy SVG Markup'}
                        </div>
                        <div className="text-[11px] font-normal text-[#6E6E73]">Paste directly</div>
                      </div>
                      <AnimatedCopyCheckIcon
                        copied={copiedKey === 'svg'}
                        className={`h-3.5 w-3.5 ${
                          copiedKey === 'svg' ? 'text-[#16A34A]' : 'text-[#6E6E73]'
                        }`}
                      />
                    </Button>
                  </div>
                ) : rasterFmt ? (
                  <div className="grid grid-cols-1 gap-2">
                    {(
                      [
                        { id: 'original', label: `Original ${rasterFmt.format}`, sub: rasterFmt.fileName },
                        { id: 'png', label: 'PNG Lossless', sub: 'Full resolution' },
                        { id: 'webp', label: 'WebP Web', sub: 'Optimized size' },
                        { id: 'jpg', label: 'JPEG Print', sub: 'White background' },
                      ] as const
                    ).map((item) => (
                      <Button
                        key={item.id}
                        type="button"
                        variant="outline"
                        disabled={busyAction !== null}
                        onClick={() => handleRasterExport(item.id)}
                        className="h-auto justify-between rounded-xl border-black/10 px-4 py-3 text-left hover:border-[#FC8019] hover:bg-[#F5F5F7]"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#1D1D1F]">{item.label}</div>
                          <div className="text-[11px] font-normal text-[#6E6E73]">{item.sub}</div>
                        </div>
                        <AnimatedDownloadIcon
                          busy={busyAction === item.id}
                          className="h-3.5 w-3.5 text-[#6E6E73]"
                        />
                      </Button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={async () => {
                        if (!primaryFmt) return;
                        const blob = await resolveFormatBlob(primaryFmt);
                        if (blob) {
                          triggerBlobDownload(blob, primaryFmt.fileName);
                          toast.success(`Downloaded ${primaryFmt.fileName}`);
                        }
                      }}
                      className="h-auto justify-between rounded-xl border-black/10 px-4 py-3 text-left hover:border-[#FC8019]"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#1D1D1F]">
                          Download {primaryFmt?.format}
                        </div>
                        <div className="text-[11px] font-normal text-[#6E6E73]">
                          {primaryFmt?.fileName}
                        </div>
                      </div>
                      <AnimatedDownloadIcon className="h-3.5 w-3.5 text-[#6E6E73]" />
                    </Button>
                    {primaryFmt?.inlineContent && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => copyText('html', primaryFmt.inlineContent!, 'HTML')}
                        className="h-auto justify-between rounded-xl border-black/10 px-4 py-3 text-left hover:border-[#FC8019]"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#1D1D1F]">
                            {copiedKey === 'html' ? 'Copied HTML' : 'Copy HTML Code'}
                          </div>
                          <div className="text-[11px] font-normal text-[#6E6E73]">
                            Ready for Gmail / Outlook
                          </div>
                        </div>
                        <AnimatedCopyCheckIcon
                          copied={copiedKey === 'html'}
                          className={`h-3.5 w-3.5 ${
                            copiedKey === 'html' ? 'text-[#16A34A]' : 'text-[#6E6E73]'
                          }`}
                        />
                      </Button>
                    )}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="code" className="mt-5 flex-1 space-y-4">
                {activeSvg && activeCodeOutput ? (
                  <>
                    <Select
                      value={selectedCodeFormat}
                      onValueChange={(v) => {
                        if (v !== null) setSelectedCodeFormat(v as SvgCodeFormatId);
                      }}
                    >
                      <SelectTrigger className="h-9 w-full rounded-xl bg-white text-xs font-medium">
                        <SelectValue>
                          {activeCodeOutput.label} ({activeCodeOutput.fileName})
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {svgCodeOutputs.map((out) => (
                          <SelectItem key={out.id} value={out.id}>
                            <span className="font-medium">{out.label}</span>
                            <span className="font-mono text-[11px] text-muted-foreground">
                              {out.fileName}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <div className="overflow-hidden rounded-xl border border-black/10 bg-[#1D1D1F]">
                      <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2">
                        <span className="font-mono text-[11px] text-white/75">
                          {activeCodeOutput.fileName}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={() =>
                              copyText(
                                `code-${activeCodeOutput.id}`,
                                activeCodeOutput.code,
                                activeCodeOutput.label
                              )
                            }
                            className="h-6 rounded-md px-2 text-[11px] text-white hover:bg-white/15 hover:text-white"
                          >
                            <AnimatedCopyCheckIcon
                              copied={copiedKey === `code-${activeCodeOutput.id}`}
                              className={`h-3 w-3 ${
                                copiedKey === `code-${activeCodeOutput.id}` ? 'text-[#4ADE80]' : ''
                              }`}
                            />
                            <span>
                              {copiedKey === `code-${activeCodeOutput.id}` ? 'Copied' : 'Copy'}
                            </span>
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={() => {
                              triggerBlobDownload(
                                new Blob([activeCodeOutput.code], {
                                  type: 'text/plain;charset=utf-8',
                                }),
                                activeCodeOutput.fileName
                              );
                              toast.success(`Downloaded ${activeCodeOutput.fileName}`);
                            }}
                            className="h-6 rounded-md px-2 text-[11px] text-white hover:bg-white/15 hover:text-white"
                          >
                            <AnimatedDownloadIcon className="h-3 w-3" />
                            <span>.{activeCodeOutput.extension}</span>
                          </Button>
                        </div>
                      </div>
                      <ScrollArea className="h-68">
                        <pre className="p-3.5 font-mono text-[11px] leading-relaxed text-[#E2E8F0]">
                          <code>{activeCodeOutput.code}</code>
                        </pre>
                      </ScrollArea>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      disabled={busyAction !== null}
                      onClick={handleDownloadAllCodeZip}
                      className="h-9 w-full rounded-xl"
                    >
                      <AnimatedArchiveIcon busy={busyAction === 'codezip'} className="h-3.5 w-3.5" />
                      <span>
                        {busyAction === 'codezip'
                          ? 'Packaging...'
                          : 'Download All 8 Formats (.zip)'}
                      </span>
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-black/15 bg-[#F5F5F7]/70 px-5 py-12 text-center">
                    <AnimatedCodeIcon className="h-7 w-7 text-[#6E6E73]" />
                    <p className="mt-3 text-xs leading-relaxed text-[#6E6E73]">
                      SVG-to-Code is available on ZeroRapid vector marks. Switch to Files for raster exports.
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
