import {
  Brain,
  Code2,
  Compass,
  Globe,
  Layers,
  MessageSquare,
  Rocket,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Toggle } from '@/components/ui/toggle';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { BrandAsset, BrandKit } from '../types/brand';
import { generateStyleGuideMarkdown, triggerBlobDownload } from '../utils/assetExporter';
import {
  AnimatedCopyCheckIcon,
  AnimatedDownloadIcon,
  AnimatedPrinterIcon,
  AnimatedSparklesIcon,
} from './AnimatedIcons';
import { AssetPreviewCanvas } from './AssetPreviewCanvas';

interface StyleGuideViewProps {
  brand: BrandKit;
  logoAssets: BrandAsset[];
}

const LUCIDE_SPECIMENS = [
  { name: 'Zap', label: 'Zero Lag', Icon: Zap, anim: { scale: [1, 1.18, 1], rotate: [0, -8, 0] } },
  { name: 'Code2', label: 'Technology', Icon: Code2, anim: { scale: [1, 1.12, 1], x: [0, 1.5, -1.5, 0] } },
  { name: 'Brain', label: 'Human Intel', Icon: Brain, anim: { scale: [1, 1.12, 1] } },
  { name: 'Sparkles', label: 'Creativity', Icon: Sparkles, anim: { rotate: [0, 12, -6, 0], scale: [1, 1.14, 1] } },
  { name: 'Users', label: 'Next Billion', Icon: Users, anim: { y: [0, -2.5, 0] } },
  { name: 'MessageSquare', label: 'Storytelling', Icon: MessageSquare, anim: { scale: [1, 1.12, 1], rotate: [0, -4, 0] } },
  { name: 'TrendingUp', label: 'Growth', Icon: TrendingUp, anim: { x: [0, 2, 0], y: [0, -2, 0] } },
  { name: 'Rocket', label: 'Rapid Ship', Icon: Rocket, anim: { x: [0, 2.5, 0], y: [0, -2.5, 0] } },
  { name: 'Globe', label: 'Global Reach', Icon: Globe, anim: { rotate: [0, 20, 0] } },
  { name: 'Share2', label: 'Distribution', Icon: Share2, anim: { scale: [1, 1.12, 1] } },
  { name: 'Layers', label: 'Systems', Icon: Layers, anim: { y: [0, -2, 0] } },
  { name: 'Compass', label: 'Direction', Icon: Compass, anim: { rotate: [0, 35, 0] } },
];

export function StyleGuideView({ brand, logoAssets }: StyleGuideViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [animateAllIcons, setAnimateAllIcons] = useState(false);
  const [liveSpecimenText, setLiveSpecimenText] = useState(
    'Zero lag, rapid delivery — storytelling built for the next billion users.'
  );

  const { styleGuide } = brand;
  const primaryLogo = logoAssets.find((a) => a.logoVariant === 'primary') || logoAssets[0];
  const coreColors = styleGuide.colors.slice(0, 5);

  const copyValue = async (id: string, val: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(id);
      toast.success(label ? `Copied ${label}: ${val}` : `Copied ${val}`);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      toast.error('Clipboard access denied');
    }
  };

  const handleDownloadMarkdown = () => {
    const md = generateStyleGuideMarkdown(brand);
    triggerBlobDownload(
      new Blob([md], { type: 'text/markdown;charset=utf-8' }),
      `${brand.slug}-style-guide.md`
    );
    toast.success(`Exported ${brand.slug}-style-guide.md`);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-black/[0.06] pb-8 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#D96200]">{brand.name}</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl">
            Style Guide
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#6E6E73]">{styleGuide.tagline}</p>
        </div>

        <div className="no-print flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDownloadMarkdown}
            className="rounded-full bg-white px-4"
          >
            <AnimatedDownloadIcon className="h-3.5 w-3.5" />
            <span>Markdown</span>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => window.print()}
            className="rounded-full bg-[#FC8019] px-4 text-white hover:bg-[#E06B0B]"
          >
            <AnimatedPrinterIcon className="h-3.5 w-3.5" />
            <span>Print / PDF</span>
          </Button>
        </div>
      </div>

      {/* 1. Brand Story */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          Brand Story
        </h2>

        <Card className="gap-0 rounded-2xl border border-black/[0.06] bg-white p-7 shadow-none sm:p-8">
          <p className="max-w-3xl text-[15px] leading-relaxed text-[#1D1D1F]">{styleGuide.mission}</p>

          <Separator className="my-7 bg-black/[0.05]" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {styleGuide.voicePillars.map((pillar) => (
              <div key={pillar.id}>
                <h3 className="font-display text-[15px] font-semibold text-[#1D1D1F]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#6E6E73]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <span className="font-hand text-xl text-[#D96200]">
              — Zero lag, rapid delivery · built for the next billion
            </span>
          </div>
        </Card>
      </section>

      {/* 2. Core Palette */}
      <section data-tour="style-guide-colors" className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            Color Palette
          </h2>
          <p className="mt-1 text-[13px] text-[#6E6E73]">
            Swiggy Orange (#FC8019) paired with Carbon, White, and neutral studio surfaces. Click any swatch to copy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {coreColors.map((color) => (
            <Tooltip key={color.id}>
              <TooltipTrigger
                render={
                  <Card
                    onClick={() => copyValue(color.id, color.hex, color.name)}
                    className="cursor-pointer gap-0 overflow-hidden rounded-2xl border border-black/[0.06] bg-white py-0 shadow-none transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
                  />
                }
              >
                <div
                  style={{ backgroundColor: color.hex }}
                  className="h-28 border-b border-black/[0.05]"
                />
                <div className="p-4">
                  <h3 className="font-display text-sm font-semibold text-[#111318]">
                    {color.name}
                  </h3>
                  <div className="mt-1 flex items-center justify-between font-mono text-xs text-[#6E6E73]">
                    <span>{copiedId === color.id ? 'Copied!' : color.hex}</span>
                    <AnimatedCopyCheckIcon
                      copied={copiedId === color.id}
                      className={`h-3.5 w-3.5 ${
                        copiedId === color.id ? 'text-[#16A34A]' : 'opacity-50'
                      }`}
                    />
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent>{color.usage}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </section>

      {/* 3. Logo & Clearspace */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1D1D1F]">
          Logo Guidelines
        </h2>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          <Card className="flex flex-col justify-between gap-0 rounded-2xl border border-black/[0.06] bg-white p-7 shadow-none lg:col-span-6">
            <div>
              <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                Clearspace &amp; Minimum Scale
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#6E6E73]">
                {styleGuide.clearspaceRule}
              </p>
            </div>

            <div className="relative my-6 flex h-44 items-center justify-center rounded-xl border border-black/[0.05] bg-[#F5F5F7]">
              {primaryLogo ? (
                <AssetPreviewCanvas
                  format={primaryLogo.formats[0]}
                  title={primaryLogo.title}
                  surface="light"
                  showClearspace
                  className="h-full w-full"
                />
              ) : null}
              <span className="pointer-events-none absolute bottom-2.5 right-3.5 font-hand text-base text-[#D96200]">
                keep 1x breathing room
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-black/[0.05] pt-5">
              <div>
                <div className="text-[11px] text-[#6E6E73]">Min Digital</div>
                <div className="mt-0.5 font-mono text-lg font-semibold text-[#1D1D1F] tabular-nums">
                  {styleGuide.minDigitalWidthPx}px
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#6E6E73]">Min Print</div>
                <div className="mt-0.5 font-mono text-lg font-semibold text-[#1D1D1F] tabular-nums">
                  {styleGuide.minPrintWidthMm}mm
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {styleGuide.guidelines.map((rule) => (
              <Card
                key={rule.id}
                className="flex flex-col justify-between gap-0 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-none"
              >
                <div>
                  <span
                    className={`text-xs font-semibold ${
                      rule.type === 'do' ? 'text-[#15803D]' : 'text-[#DC2626]'
                    }`}
                  >
                    {rule.type === 'do' ? 'Do' : 'Don’t'}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-semibold text-[#111318]">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
                    {rule.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Typography — Outfit */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1D1D1F]">
              Typography — Outfit
            </h2>
            <p className="mt-1 text-[13px] text-[#6E6E73]">
              Unified geometric typeface across product, campaign, and storytelling copy.
            </p>
          </div>
          <Input
            type="text"
            value={liveSpecimenText}
            onChange={(e) => setLiveSpecimenText(e.target.value)}
            aria-label="Live typography specimen text"
            className="h-10 w-full rounded-full bg-white px-4 text-xs sm:w-80"
          />
        </div>

        <Card className="gap-0 divide-y divide-black/[0.05] rounded-2xl border border-black/[0.06] bg-white py-0 shadow-none">
          {styleGuide.typography.map((spec) => (
            <div
              key={spec.id}
              className="grid grid-cols-1 items-center gap-6 px-7 py-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="font-display text-sm font-semibold text-[#111318]">
                  {spec.role}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#6E6E73] tabular-nums">
                  {spec.fontFamily} · {spec.weight} · {spec.sizePx}px
                </div>
              </div>
              <div className="min-w-0 lg:col-span-8">
                <div
                  style={{
                    fontFamily: `"${spec.fontFamily}", sans-serif`,
                    fontWeight: Number(spec.weight) || 400,
                    fontSize: `${Math.min(spec.sizePx, 42)}px`,
                    lineHeight: spec.lineHeight,
                    letterSpacing: spec.letterSpacing,
                  }}
                  className="truncate text-[#111318]"
                >
                  {liveSpecimenText || spec.sampleText}
                </div>
              </div>
            </div>
          ))}
        </Card>
      </section>

      {/* 5. Iconography — Animated Lucide Icons */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1D1D1F]">
              Iconography — Lucide
            </h2>
            <p className="mt-1 text-[13px] text-[#6E6E73]">
              2px stroke weight on a 24×24 optical grid with fluid spring motion. Click any icon to copy its import.
            </p>
          </div>

          <Toggle
            variant="outline"
            size="sm"
            pressed={animateAllIcons}
            onPressedChange={setAnimateAllIcons}
            className={`h-8 rounded-full bg-white px-3.5 text-xs ${
              animateAllIcons
                ? 'border-[#FC8019] bg-[#FC8019]/10 text-[#B84E00] hover:bg-[#FC8019]/15'
                : ''
            }`}
          >
            <AnimatedSparklesIcon active={animateAllIcons} className="h-3.5 w-3.5" />
            <span>{animateAllIcons ? 'Animating' : 'Animate All'}</span>
          </Toggle>
        </div>

        <Card className="gap-0 rounded-2xl border border-black/[0.06] bg-white p-7 shadow-none">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {LUCIDE_SPECIMENS.map(({ name, label, Icon, anim }) => (
              <Tooltip key={name}>
                <TooltipTrigger
                  render={
                    <button
                      type="button"
                      onClick={() =>
                        copyValue(`icon-${name}`, `import { ${name} } from 'lucide-react';`, name)
                      }
                      className="group flex flex-col items-center justify-center rounded-xl border border-black/[0.05] bg-[#F5F5F7]/70 p-4 text-center transition-colors hover:border-[#FC8019]/50 hover:bg-white"
                    />
                  }
                >
                  <motion.div
                    whileHover={{ ...anim, transition: { duration: 0.45 } }}
                    animate={
                      animateAllIcons
                        ? {
                            ...anim,
                            transition: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' },
                          }
                        : undefined
                    }
                    className="text-[#1D1D1F] transition-colors group-hover:text-[#FC8019]"
                  >
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </motion.div>
                  <span className="mt-2.5 text-xs font-semibold text-[#1D1D1F]">{label}</span>
                  <span className="mt-0.5 font-mono text-[10px] text-[#6E6E73]">
                    {copiedId === `icon-${name}` ? 'Copied!' : name}
                  </span>
                </TooltipTrigger>
                <TooltipContent>Copy {name} import</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
