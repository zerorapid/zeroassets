import { useEffect, useRef, useState } from 'react';
import { Pipette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { formatRgb, hexToRgb, normalizeHex } from '@/src/utils/colorUtils';

interface ColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
  presets?: string[];
  label?: string;
  className?: string;
}

const DEFAULT_PRESETS = [
  '#FC8019',
  '#111318',
  '#16A34A',
  '#D97706',
  '#DC2626',
  '#6E6E73',
  '#F5F5F7',
  '#FFFFFF',
];

function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : Math.round((d / max) * 100);
  const v = Math.round(max * 100);
  return { h, s, v };
}

function hsvToHex(h: number, s: number, v: number): string {
  const sn = s / 100;
  const vn = v / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = vn - c;
  let rp = 0;
  let gp = 0;
  let bp = 0;

  if (h < 60) {
    rp = c;
    gp = x;
  } else if (h < 120) {
    rp = x;
    gp = c;
  } else if (h < 180) {
    gp = c;
    bp = x;
  } else if (h < 240) {
    gp = x;
    bp = c;
  } else if (h < 300) {
    rp = x;
    bp = c;
  } else {
    rp = c;
    bp = x;
  }

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${toHex(rp)}${toHex(gp)}${toHex(bp)}`;
}

export function ColorPicker({
  value,
  onChange,
  presets = DEFAULT_PRESETS,
  label,
  className = '',
}: ColorPickerProps) {
  const normalized = normalizeHex(value);
  const [hexDraft, setHexDraft] = useState(normalized);
  const { r, g, b } = hexToRgb(normalized);
  const [hsv, setHsv] = useState(() => rgbToHsv(r, g, b));
  const satPlaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nextNorm = normalizeHex(value);
    setHexDraft(nextNorm);
    const rgb = hexToRgb(nextNorm);
    setHsv(rgbToHsv(rgb.r, rgb.g, rgb.b));
  }, [value]);

  const commitHsv = (nextH: number, nextS: number, nextV: number) => {
    setHsv({ h: nextH, s: nextS, v: nextV });
    const nextHex = hsvToHex(nextH, nextS, nextV);
    setHexDraft(nextHex);
    onChange(nextHex);
  };

  const handlePlanePointer = (clientX: number, clientY: number) => {
    const plane = satPlaneRef.current;
    if (!plane) return;
    const rect = plane.getBoundingClientRect();
    const x = Math.min(Math.max(0, clientX - rect.left), rect.width);
    const y = Math.min(Math.max(0, clientY - rect.top), rect.height);
    const nextS = Math.round((x / rect.width) * 100);
    const nextV = Math.round((1 - y / rect.height) * 100);
    commitHsv(hsv.h, nextS, nextV);
  };

  const pureHueHex = hsvToHex(hsv.h, 100, 100);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className={`h-9 justify-start gap-2.5 rounded-xl border-black/10 bg-white px-3 font-mono text-xs font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] ${className}`}
          />
        }
      >
        <span
          style={{ backgroundColor: normalized }}
          className="h-4 w-4 shrink-0 rounded-full border border-black/15"
        />
        <span className="truncate">{label ? `${label}: ${normalized}` : normalized}</span>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-72 rounded-2xl border border-black/10 bg-white p-4 shadow-2xl">
        <div className="space-y-3.5">
          {/* Interactive Saturation / Brightness Plane */}
          <div
            ref={satPlaneRef}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              handlePlanePointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) handlePlanePointer(e.clientX, e.clientY);
            }}
            style={{ backgroundColor: pureHueHex }}
            className="relative h-36 w-full cursor-crosshair overflow-hidden rounded-xl border border-black/10 select-none"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div
              style={{
                left: `${hsv.s}%`,
                top: `${100 - hsv.v}%`,
                backgroundColor: normalized,
              }}
              className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md"
            />
          </div>

          {/* Hue Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
              <Label className="text-[11px] font-medium">Hue</Label>
              <span className="font-mono tabular-nums">{hsv.h}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={hsv.h}
              aria-label="Color hue"
              onChange={(e) => commitHsv(Number(e.target.value), hsv.s, hsv.v)}
              style={{
                background:
                  'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)',
              }}
              className="h-2.5 w-full cursor-pointer appearance-none rounded-full outline-none"
            />
          </div>

          {/* HEX Input & RGB Readout */}
          <div className="grid grid-cols-1 gap-2">
            <div className="flex items-center gap-2">
              <Pipette className="h-3.5 w-3.5 shrink-0 text-[#6E6E73]" />
              <Input
                value={hexDraft}
                onChange={(e) => {
                  const val = e.target.value;
                  setHexDraft(val);
                  if (/^#?[0-9a-fA-F]{6}$/.test(val.trim())) {
                    onChange(normalizeHex(val));
                  }
                }}
                placeholder="#FC8019"
                className="h-8 rounded-lg font-mono text-xs"
              />
            </div>
            <div className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
              {formatRgb(normalized)}
            </div>
          </div>

          <Separator className="bg-black/[0.06]" />

          {/* Swatch Presets */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-[#6E6E73]">Swatches</span>
            <div className="grid grid-cols-8 gap-1.5">
              {presets.map((preset) => {
                const pNorm = normalizeHex(preset);
                const active = pNorm === normalized;
                return (
                  <button
                    key={pNorm}
                    type="button"
                    title={pNorm}
                    onClick={() => onChange(pNorm)}
                    style={{ backgroundColor: pNorm }}
                    className={`h-6 w-6 rounded-full border transition-transform hover:scale-110 ${
                      active ? 'ring-2 ring-[#FC8019] ring-offset-1 border-black/20' : 'border-black/15'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
