import { X } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  AnimatedArrowIcon,
  AnimatedCompassIcon,
  AnimatedCopyCheckIcon,
} from './AnimatedIcons';

export interface TourStep {
  id: string;
  targetSelector: string;
  section?: 'assets' | 'style-guide' | 'tokens';
  handNote: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface SmartTourGuideProps {
  isOpen: boolean;
  steps: TourStep[];
  onClose: (completed: boolean) => void;
  onNavigateSection: (section: 'assets' | 'style-guide' | 'tokens') => void;
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function SmartTourGuide({
  isOpen,
  steps,
  onClose,
  onNavigateSection,
}: SmartTourGuideProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<RectBox | null>(null);

  const currentStep = steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !currentStep?.section) return;
    onNavigateSection(currentStep.section);
  }, [isOpen, stepIndex, currentStep?.section, onNavigateSection]);

  const measureTarget = useCallback(() => {
    if (!isOpen || !currentStep) return;
    const el = document.querySelector(currentStep.targetSelector) as HTMLElement | null;
    if (!el) {
      setTargetRect(null);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      setTargetRect(null);
      return;
    }

    setTargetRect({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    });
  }, [isOpen, currentStep]);

  useLayoutEffect(() => {
    if (!isOpen || !currentStep) return;

    const timer = window.setTimeout(() => {
      const el = document.querySelector(currentStep.targetSelector) as HTMLElement | null;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
      window.setTimeout(measureTarget, 180);
    }, 60);

    const handleReposition = () => measureTarget();
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [isOpen, stepIndex, currentStep, measureTarget]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose(false);
      } else if (e.key === 'ArrowRight') {
        if (isLast) onClose(true);
        else setStepIndex((i) => Math.min(steps.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isLast, steps.length, onClose]);

  if (!isOpen || !currentStep) return null;

  const cardWidth = 340;
  const cardHeightEstimate = 240;
  const margin = 16;

  let popoverTop = Math.max(margin, window.innerHeight / 2 - cardHeightEstimate / 2);
  let popoverLeft = Math.max(margin, window.innerWidth / 2 - cardWidth / 2);

  if (targetRect) {
    const spaceBelow = window.innerHeight - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;
    const spaceRight = window.innerWidth - (targetRect.left + targetRect.width);

    if (spaceBelow >= cardHeightEstimate + 24) {
      popoverTop = targetRect.top + targetRect.height + 14;
      popoverLeft = Math.min(
        Math.max(margin, targetRect.left),
        window.innerWidth - cardWidth - margin
      );
    } else if (spaceAbove >= cardHeightEstimate + 24) {
      popoverTop = Math.max(margin, targetRect.top - cardHeightEstimate - 14);
      popoverLeft = Math.min(
        Math.max(margin, targetRect.left),
        window.innerWidth - cardWidth - margin
      );
    } else if (spaceRight >= cardWidth + 24) {
      popoverTop = Math.min(
        Math.max(margin, targetRect.top),
        window.innerHeight - cardHeightEstimate - margin
      );
      popoverLeft = targetRect.left + targetRect.width + 14;
    } else {
      popoverTop = Math.min(
        Math.max(margin, targetRect.top + 16),
        window.innerHeight - cardHeightEstimate - margin
      );
      popoverLeft = Math.max(margin, targetRect.left - cardWidth - 14);
    }
  }

  const padding = 6;
  const progressPercent = ((stepIndex + 1) / steps.length) * 100;

  return (
    <div
      className="no-print fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Tour"
    >
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity duration-150"
        onClick={() => onClose(false)}
      />

      {targetRect && (
        <div
          aria-hidden="true"
          style={{
            top: targetRect.top - padding,
            left: targetRect.left - padding,
            width: targetRect.width + padding * 2,
            height: targetRect.height + padding * 2,
          }}
          className="pointer-events-none fixed z-10 rounded-2xl border-2 border-[#FC8019] bg-white/5 shadow-[0_0_0_9999px_rgba(17,19,24,0.38)] transition-all duration-200"
        />
      )}

      <Card
        style={{
          top: popoverTop,
          left: popoverLeft,
          width: Math.min(cardWidth, window.innerWidth - 32),
        }}
        className="fixed z-20 gap-0 rounded-2xl border border-black/[0.08] bg-white/95 p-6 shadow-2xl backdrop-blur-xl transition-all duration-200"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <AnimatedCompassIcon active className="h-4 w-4 text-[#FC8019]" />
            <span className="font-hand text-xl font-semibold leading-none text-[#D96200]">
              {currentStep.handNote}
            </span>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => onClose(false)}
            aria-label="Close tour"
            className="h-7 w-7 rounded-full text-[#6E6E73] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <h3 className="mt-3 font-display text-base font-semibold text-[#1D1D1F]">
          {currentStep.title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#6E6E73]">
          {currentStep.description}
        </p>

        {currentStep.actionLabel && currentStep.onAction && (
          <div className="mt-3.5">
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => {
                currentStep.onAction?.();
              }}
              className="rounded-full border-[#FC8019]/30 bg-[#FC8019]/10 px-3.5 text-xs font-medium text-[#B84E00] hover:bg-[#FC8019]/15"
            >
              <span>{currentStep.actionLabel}</span>
            </Button>
          </div>
        )}

        <Progress value={progressPercent} className="mt-5" />

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
            {stepIndex + 1} / {steps.length}
          </span>

          <div className="flex items-center gap-2">
            {!isFirst && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="h-8 rounded-full px-3.5 text-xs"
              >
                <AnimatedArrowIcon direction="left" className="h-3.5 w-3.5" />
                <span>Back</span>
              </Button>
            )}

            <Button
              type="button"
              size="sm"
              onClick={() => {
                if (isLast) onClose(true);
                else setStepIndex((i) => Math.min(steps.length - 1, i + 1));
              }}
              className="h-8 rounded-full bg-[#1D1D1F] px-4 text-xs text-white hover:bg-[#FC8019]"
            >
              {isLast ? (
                <>
                  <AnimatedCopyCheckIcon copied className="h-3.5 w-3.5" />
                  <span>Done</span>
                </>
              ) : (
                <>
                  <span>Next</span>
                  <AnimatedArrowIcon direction="right" className="h-3.5 w-3.5" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
