import { FileSpreadsheet, FileText, FileType, Film } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import type { AssetFormatFile, PreviewSurface } from '../types/brand';
import { recolorSvgMarkup, resolveFormatBlob } from '../utils/assetExporter';
import { AnimatedArchiveIcon, AnimatedCodeIcon, AnimatedImageIcon } from './AnimatedIcons';

interface AssetPreviewCanvasProps {
  format?: AssetFormatFile;
  title: string;
  surface?: PreviewSurface;
  brandBgHex?: string;
  recolorHex?: string;
  showClearspace?: boolean;
  className?: string;
}

export function getSurfaceClasses(surface: PreviewSurface): { bgClass: string; style?: Record<string, string> } {
  switch (surface) {
    case 'dark':
      return { bgClass: 'bg-[#111318] text-white' };
    case 'checker-light':
      return { bgClass: 'bg-transparency-grid text-[#111318]' };
    case 'checker-dark':
      return { bgClass: 'bg-transparency-grid-dark text-white' };
    case 'brand':
      return { bgClass: 'bg-[#FC8019] text-white' };
    case 'light':
    default:
      return { bgClass: 'bg-white text-[#111318]' };
  }
}

export function AssetPreviewCanvas({
  format,
  title,
  surface = 'light',
  brandBgHex,
  recolorHex,
  showClearspace = false,
  className = '',
}: AssetPreviewCanvasProps) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  const ext = format?.format.toUpperCase() || '';
  const isSvg = ext === 'SVG';
  const isImage = ['PNG', 'JPG', 'JPEG', 'WEBP', 'GIF', 'ICO'].includes(ext);

  const processedSvg = useMemo(() => {
    if (!isSvg || !format?.inlineContent) return null;
    return recolorHex ? recolorSvgMarkup(format.inlineContent, recolorHex) : format.inlineContent;
  }, [isSvg, format?.inlineContent, recolorHex]);

  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;
    setHasError(false);

    async function loadPreview() {
      if (!format) {
        setObjectUrl(null);
        return;
      }

      if (isSvg && processedSvg) {
        const blob = new Blob([processedSvg], { type: 'image/svg+xml;charset=utf-8' });
        createdUrl = URL.createObjectURL(blob);
        if (active) setObjectUrl(createdUrl);
        return;
      }

      if (format.externalUrl) {
        if (active) setObjectUrl(format.externalUrl);
        return;
      }

      if (isImage) {
        const blob = await resolveFormatBlob(format);
        if (blob && active) {
          createdUrl = URL.createObjectURL(blob);
          setObjectUrl(createdUrl);
        } else if (active) {
          setObjectUrl(null);
        }
        return;
      }

      setObjectUrl(null);
    }

    loadPreview();

    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [format, isSvg, isImage, processedSvg]);

  const surfaceMeta = getSurfaceClasses(surface);
  const customStyle =
    surface === 'brand' && brandBgHex
      ? { backgroundColor: brandBgHex }
      : undefined;

  const isDarkBg = surface === 'dark' || surface === 'checker-dark' || surface === 'brand';

  const renderNonImageFallback = () => {
    const label = ext || 'FILE';
    let iconNode = <FileText className="h-5 w-5" />;
    if (ext === 'HTML' || ext === 'CSS' || ext === 'JSON') {
      iconNode = <AnimatedCodeIcon className="h-5 w-5" active />;
    } else if (['WOFF2', 'WOFF', 'TTF', 'OTF'].includes(ext)) {
      iconNode = <FileType className="h-5 w-5" />;
    } else if (['ZIP', 'RAR', '7Z'].includes(ext)) {
      iconNode = <AnimatedArchiveIcon className="h-5 w-5" />;
    } else if (['MP4', 'MOV', 'WEBM'].includes(ext)) {
      iconNode = <Film className="h-5 w-5" />;
    } else if (['CSV', 'XLSX'].includes(ext)) {
      iconNode = <FileSpreadsheet className="h-5 w-5" />;
    } else if (isImage || isSvg) {
      iconNode = <AnimatedImageIcon className="h-5 w-5" />;
    }

    return (
      <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
        <motion.div
          whileHover={{ scale: 1.06 }}
          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
            isDarkBg ? 'border-white/15 bg-white/10 text-white' : 'border-[#E4E6EB] bg-[#F1F3F6] text-[#111318]'
          }`}
        >
          {iconNode}
        </motion.div>
        <Badge
          variant="outline"
          className={`font-mono text-[11px] font-medium tracking-wider ${
            isDarkBg ? 'border-white/15 bg-white/10 text-white/85' : 'border-black/10 text-[#5A6070]'
          }`}
        >
          .{label}
        </Badge>
      </div>
    );
  };

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden transition-colors duration-150 ${surfaceMeta.bgClass} ${className}`}
      style={customStyle}
    >
      {objectUrl && !hasError ? (
        <div className="relative flex h-full w-full items-center justify-center p-5">
          <div
            className={`relative flex h-full w-full items-center justify-center ${
              showClearspace ? 'border border-dashed border-[#FC8019] p-4' : ''
            }`}
          >
            {showClearspace && (
              <Badge
                variant="outline"
                className="absolute -top-3 left-2 border-[#FC8019]/40 bg-white/95 font-mono text-[10px] font-medium text-[#D96200]"
              >
                1x Clearspace
              </Badge>
            )}
            <img
              src={objectUrl}
              alt={title}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`max-h-full max-w-full object-contain ${
                isSvg ? 'h-full w-full' : ext !== 'PNG' && ext !== 'WEBP' ? 'h-full w-full object-cover rounded' : ''
              }`}
            />
          </div>
        </div>
      ) : (
        renderNonImageFallback()
      )}
    </div>
  );
}
