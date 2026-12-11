import { Menu, Search } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Toaster } from '@/components/ui/sonner';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  AnimatedCompassIcon,
  AnimatedDownloadIcon,
  AnimatedShapesIcon,
  AnimatedZeroLogoIcon,
} from './components/AnimatedIcons';
import { AssetCard } from './components/AssetCard';
import { AssetInspectorModal } from './components/AssetInspectorModal';
import { SmartTourGuide, type TourStep } from './components/SmartTourGuide';
import { StyleGuideView } from './components/StyleGuideView';
import { TokensAndBackupView } from './components/TokensAndBackupView';
import { STARTER_ASSETS, STARTER_BRANDS } from './data/starterBrands';
import type { AssetCategory, BrandAsset, PreviewSurface } from './types/brand';
import { downloadBrandPressKitZip } from './utils/assetExporter';

type WorkspaceSection = 'assets' | 'style-guide' | 'tokens';
type CategoryFilter = 'all' | 'logo' | 'campaign' | 'templates';

const SURFACE_LABELS: Record<'auto' | PreviewSurface, string> = {
  auto: 'Surface: Default',
  light: 'Surface: Light',
  dark: 'Surface: Dark',
  'checker-light': 'Surface: Grid',
  'checker-dark': 'Surface: Dark Grid',
  brand: 'Surface: Orange',
};

const ACTIVE_BRAND = STARTER_BRANDS[0];
const STANDARD_ASSETS = STARTER_ASSETS;

export default function App() {
  const [section, setSection] = useState<WorkspaceSection>('assets');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [surfaceOverride, setSurfaceOverride] = useState<'auto' | PreviewSurface>('auto');

  const [inspectingAssetId, setInspectingAssetId] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [tourCompleted, setTourCompleted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('zerorapid_tour_completed') === 'true';
    } catch {
      return false;
    }
  });

  const logoAssets = useMemo(
    () => STANDARD_ASSETS.filter((a) => a.category === 'logo'),
    []
  );

  const filteredAssets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return STANDARD_ASSETS
      .filter((a) => {
        if (categoryFilter === 'logo' && a.category !== 'logo') return false;
        if (
          categoryFilter === 'campaign' &&
          a.category !== 'social' &&
          a.category !== 'photography'
        ) {
          return false;
        }
        if (categoryFilter === 'templates' && a.category !== 'template') return false;

        if (q) {
          const hay = [
            a.title,
            a.description,
            a.category,
            ...a.tags,
            ...a.formats.map((f) => f.format),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .map((a) =>
        surfaceOverride === 'auto' ? a : { ...a, preferredBg: surfaceOverride }
      );
  }, [categoryFilter, searchQuery, surfaceOverride]);

  const inspectingAsset: BrandAsset | null = useMemo(
    () => STANDARD_ASSETS.find((a) => a.id === inspectingAssetId) || null,
    [inspectingAssetId]
  );

  const brandPrimaryHex = '#FC8019';

  const handleDownloadPressKit = async () => {
    if (zipBusy) return;
    setZipBusy(true);
    try {
      await downloadBrandPressKitZip(ACTIVE_BRAND, STANDARD_ASSETS);
      toast.success(`Downloaded ${ACTIVE_BRAND.slug}-complete-brand-kit.zip`);
    } finally {
      setZipBusy(false);
    }
  };

  const navToSection = useCallback(
    (next: WorkspaceSection, cat: 'all' | AssetCategory = 'all') => {
      setSection(next);
      if (cat === 'logo') setCategoryFilter('logo');
      else if (cat === 'all') setCategoryFilter('all');
      setMobileNavOpen(false);
    },
    []
  );

  const handleCloseTour = useCallback((completed: boolean) => {
    setTourOpen(false);
    if (completed) {
      setTourCompleted(true);
      try {
        localStorage.setItem('zerorapid_tour_completed', 'true');
      } catch {
        // ignore storage restrictions
      }
    }
  }, []);

  const tourSteps: TourStep[] = useMemo(
    () => [
      {
        id: 'foundation',
        targetSelector: '[data-tour="hero-brand"]',
        section: 'assets',
        handNote: '01. ZeroAssets',
        title: 'Zero Lag. Rapid Delivery.',
        description:
          'Official home for ZeroRapid’s brand marks, Outfit typography, Swiggy Orange palette, and Lucide icon standards.',
      },
      {
        id: 'assets-grid',
        targetSelector: '[data-tour="asset-grid"]',
        section: 'assets',
        handNote: '02. Click any mark',
        title: 'Export Files or SVG Code',
        description:
          'Select any asset to preview on light, dark, or orange surfaces, download PNG/WebP/SVG, or copy React TSX and CSS code.',
        actionLabel: logoAssets[0] ? `Inspect ${logoAssets[0].title}` : undefined,
        onAction: logoAssets[0]
          ? () => {
              setTourOpen(false);
              setInspectingAssetId(logoAssets[0].id);
            }
          : undefined,
      },
      {
        id: 'style-guide',
        targetSelector: '[data-tour="style-guide-colors"]',
        section: 'style-guide',
        handNote: '03. Brand Foundation',
        title: 'Story, Swiggy Orange & Outfit',
        description:
          'Review the Tech + Human Intelligence brand story, copy core hex colors, test Outfit type weights, and preview animated Lucide icons.',
      },
      {
        id: 'press-kit',
        targetSelector: '[data-tour="presskit-cta"]',
        section: 'tokens',
        handNote: '04. Everything in one ZIP',
        title: 'Tokens & Press Kit',
        description:
          'Copy CSS, Tailwind, or JSON design tokens—or download the complete ZeroRapid kit in one click.',
      },
    ],
    [logoAssets]
  );

  return (
    <TooltipProvider delay={200}>
      <div className="flex min-h-screen flex-col bg-[#F5F5F7] text-[#1D1D1F]">
        {/* Minimal Apple-like Top Bar */}
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-6 border-b border-black/[0.06] bg-white/80 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex shrink-0 items-center gap-2.5">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className="h-9 w-9 rounded-full md:hidden"
            >
              <Menu className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => navToSection('assets', 'all')}
              className="h-10 shrink-0 gap-2 whitespace-nowrap rounded-full px-2 font-display text-lg font-bold tracking-tight text-[#1D1D1F] hover:bg-black/[0.04]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 120" fill="none" style={{ height: 40, width: 'auto' }} className="shrink-0">
                <defs><style>{`@import url('https://fonts.googleapis.com/css2?family=Geist+Pixel:wght@400;500;600;700&display=swap');`}</style></defs>
                <g transform="translate(28, 30)">
                  <g transform="translate(0.00, 0.00) scale(2.5000)" color="#E50606"><path fill="currentColor" d="M4 13h8v6h2v2h-2v2h-2v-8H2v-4h2zm12 6h-2v-2h2zm2-2h-2v-2h2zm2-2h-2v-2h2zm-6-6h8v4h-2v-2h-8V5h-2V3h2V1h2zm-8 2H4V9h2zm2-2H6V7h2zm2-2H8V5h2z"/></g>
                </g>
                <text x="108" y="78" textAnchor="start" fontFamily="'Geist Pixel', monospace" fontSize="54" fontWeight="700" letterSpacing="-1.2">
                  <tspan fill="#09090B">Zero</tspan><tspan fill="#E50606"> Assets</tspan>
                </text>
              </svg>
            </Button>
          </div>

          <nav className="hidden items-center gap-9 text-[13px] font-medium text-[#6E6E73] md:flex">
            {(
              [
                { id: 'assets', label: 'Assets' },
                { id: 'style-guide', label: 'Style Guide' },
                { id: 'tokens', label: 'Tokens' },
              ] as const
            ).map((link) => {
              const active = section === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navToSection(link.id, 'all')}
                  className={`shrink-0 whitespace-nowrap border-b-2 py-5 transition-colors ${
                    active
                      ? 'border-[#FC8019] text-[#1D1D1F]'
                      : 'border-transparent hover:text-[#1D1D1F]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setTourOpen(true)}
                    aria-label="Smart Tour Guide"
                    className="h-9 w-9 rounded-full text-[#6E6E73] hover:bg-black/[0.05] hover:text-[#D96200]"
                  />
                }
              >
                <AnimatedCompassIcon active={!tourCompleted} className="h-4 w-4" />
              </TooltipTrigger>
              <TooltipContent>Smart Tour</TooltipContent>
            </Tooltip>

            <Button
              type="button"
              data-tour="presskit-cta"
              onClick={handleDownloadPressKit}
              disabled={zipBusy}
              className="h-9 shrink-0 whitespace-nowrap rounded-full bg-[#FC8019] px-4 text-xs text-white hover:bg-[#E06B0B]"
            >
              <AnimatedDownloadIcon busy={zipBusy} className="h-3.5 w-3.5" />
              <span>{zipBusy ? 'Packaging...' : 'Press Kit'}</span>
            </Button>
          </div>
        </header>

        {/* Mobile Sheet Navigation */}
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetContent side="left" className="w-72 bg-[#F5F5F7] p-0">
            <SheetHeader className="border-b border-black/[0.06] bg-white px-5 py-4">
              <SheetTitle className="flex items-center gap-2 font-display text-base font-bold">
                <AnimatedZeroLogoIcon className="h-5 w-5 text-[#1D1D1F]" />
                <span>ZeroAssets</span>
              </SheetTitle>
              <SheetDescription className="sr-only">Navigation</SheetDescription>
            </SheetHeader>
            <div className="space-y-1 p-4">
              {(
                [
                  { id: 'assets', label: 'Assets' },
                  { id: 'style-guide', label: 'Style Guide' },
                  { id: 'tokens', label: 'Tokens' },
                ] as const
              ).map((item) => (
                <Button
                  key={item.id}
                  type="button"
                  variant={section === item.id ? 'secondary' : 'ghost'}
                  onClick={() => navToSection(item.id, 'all')}
                  className={`h-10 w-full justify-start rounded-xl px-3.5 text-sm font-medium ${
                    section === item.id ? 'bg-white text-[#1D1D1F] shadow-xs' : 'text-[#6E6E73]'
                  }`}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </SheetContent>
        </Sheet>

        {/* Spacious Single-Column Viewport */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-10 lg:py-14">
          {section === 'style-guide' ? (
            <StyleGuideView brand={ACTIVE_BRAND} logoAssets={logoAssets} />
          ) : section === 'tokens' ? (
            <TokensAndBackupView brand={ACTIVE_BRAND} brandAssets={STANDARD_ASSETS} />
          ) : (
            <div className="space-y-10 pb-16">
              {/* Calm Apple-Style Editorial Header */}
              <section data-tour="hero-brand" className="max-w-2xl">
                <p className="text-xs font-medium text-[#D96200]">ZeroRapid</p>
                <h1 className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl">
                  ZeroAssets
                </h1>
                <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">
                  Zero Lag, Rapid Delivery — official brand marks, Outfit typography, Swiggy Orange palette, and production exports.
                </p>
              </section>

              {/* Simple Filter & Search Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Tabs
                  value={categoryFilter}
                  onValueChange={(v) => setCategoryFilter(v as CategoryFilter)}
                >
                  <TabsList className="h-10 rounded-full bg-black/[0.05] p-1">
                    <TabsTrigger value="all" className="rounded-full px-4 text-xs">
                      All
                    </TabsTrigger>
                    <TabsTrigger value="logo" className="rounded-full px-4 text-xs">
                      Logos
                    </TabsTrigger>
                    <TabsTrigger value="campaign" className="rounded-full px-4 text-xs">
                      Campaign
                    </TabsTrigger>
                    <TabsTrigger value="templates" className="rounded-full px-4 text-xs">
                      Templates
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="flex flex-1 items-center gap-2 sm:max-w-md">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6E6E73]" />
                    <Input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search assets..."
                      className="h-10 rounded-full border-black/[0.07] bg-white pl-9 pr-4 text-xs shadow-none"
                    />
                  </div>

                  <Select
                    value={surfaceOverride}
                    onValueChange={(v) => {
                      if (v !== null) setSurfaceOverride(v as 'auto' | PreviewSurface);
                    }}
                  >
                    <SelectTrigger
                      aria-label="Preview background surface"
                      className="h-10 min-w-36 rounded-full border-black/[0.07] bg-white px-3.5 text-xs text-[#1D1D1F] shadow-none"
                    >
                      <SelectValue>{SURFACE_LABELS[surfaceOverride]}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Surface: Default</SelectItem>
                      <SelectItem value="light">Surface: Light</SelectItem>
                      <SelectItem value="dark">Surface: Dark</SelectItem>
                      <SelectItem value="checker-light">Surface: Grid</SelectItem>
                      <SelectItem value="brand">Surface: Orange</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Clean Asset Grid */}
              {filteredAssets.length > 0 ? (
                <div data-tour="asset-grid" className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredAssets.map((asset) => (
                    <AssetCard
                      key={asset.id}
                      asset={asset}
                      brandPrimaryHex={brandPrimaryHex}
                      onInspect={(a) => setInspectingAssetId(a.id)}
                    />
                  ))}
                </div>
              ) : (
                <Card className="flex flex-col items-center justify-center gap-0 rounded-2xl border border-dashed border-black/15 bg-white px-6 py-14 text-center shadow-none">
                  <AnimatedShapesIcon className="h-8 w-8 text-[#6E6E73]" />
                  <p className="mt-3 text-sm font-medium text-[#1D1D1F]">
                    No assets match your search
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                    }}
                    className="mt-4 rounded-full px-4 text-xs"
                  >
                    Show All Assets
                  </Button>
                </Card>
              )}
            </div>
          )}
        </main>

        {/* Inspector Modal */}
        {inspectingAsset && (
          <AssetInspectorModal
            asset={inspectingAsset}
            brand={ACTIVE_BRAND}
            onClose={() => setInspectingAssetId(null)}
          />
        )}

        <SmartTourGuide
          isOpen={tourOpen}
          steps={tourSteps}
          onClose={handleCloseTour}
          onNavigateSection={(next) =>
            navToSection(
              next === 'style-guide' ? 'style-guide' : next === 'tokens' ? 'tokens' : 'assets',
              'all'
            )
          }
        />

        <footer className="no-print border-t border-black/[0.06] bg-white/80 py-4 text-center">
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[#6E6E73] transition-colors hover:bg-black/[0.04] hover:text-[#1D1D1F] cursor-pointer"
          >
            <span>Developed by</span>
            <span className="font-bold tracking-wider text-[#1D1D1F]">ZERORAPID</span>
          </button>
        </footer>

        <Dialog open={aboutOpen} onOpenChange={setAboutOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-base font-bold tracking-tight">
                ZeroAssets · Internal Brand Vault
              </DialogTitle>
              <DialogDescription className="text-xs text-[#6E6E73]">
                Developed by ZERORAPID
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 text-xs leading-relaxed text-[#48484A]">
              <p>
                <strong>ZeroAssets</strong> is built purely for the internal{' '}
                <strong>ZeroRapid</strong> team to store, preview, and export official brand
                marks, typography, color palettes, and design tokens.
              </p>
              <p>
                All assets run locally in your browser with zero external tracking, ensuring fast
                and consistent delivery across ZeroRapid products and client campaigns.
              </p>
            </div>
          </DialogContent>
        </Dialog>

        <Toaster position="bottom-right" />
      </div>
    </TooltipProvider>
  );
}
