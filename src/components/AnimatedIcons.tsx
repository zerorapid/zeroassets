import { motion } from 'motion/react';
import type { SVGProps } from 'react';

export interface AnimatedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  active?: boolean;
  busy?: boolean;
  className?: string;
}

const SPRING = { type: 'spring' as const, stiffness: 420, damping: 24 };

export function AnimatedZeroLogoIcon({
  className = 'h-6 w-6',
  active = false,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 233.86 233.73"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.polygon
        points="51.33 116.91 91.03 168.57 65.92 168.57 26.23 116.92 26.22 116.91 26.23 116.89 65.93 65.24 91.03 65.24 51.33 116.91"
        variants={{
          rest: { x: 0 },
          hover: { x: -7, transition: SPRING },
        }}
      />
      <motion.polygon
        points="182.53 116.91 142.83 168.57 167.94 168.57 207.63 116.92 207.64 116.91 207.63 116.89 167.93 65.24 142.83 65.24 182.53 116.91"
        variants={{
          rest: { x: 0 },
          hover: { x: 7, transition: SPRING },
        }}
      />
      <motion.path
        d="M111.37,168.1q2.2-20.53,4.39-41.07h-29.34l36.06-61.87q-2.19,20.53-4.39,41.06h29.35Q129.41,137.15,111.37,168.1Z"
        fill="#FC8019"
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.08, transition: SPRING },
        }}
        style={{ transformOrigin: '117px 117px' }}
      />
    </motion.svg>
  );
}

export function AnimatedDownloadIcon({
  className = 'h-3.5 w-3.5',
  busy = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={busy ? 'busy' : 'rest'}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <motion.g
        variants={{
          rest: { y: 0 },
          hover: { y: 2.2, transition: SPRING },
          busy: {
            y: [0, 3, 0],
            transition: { repeat: Infinity, duration: 0.75, ease: 'easeInOut' },
          },
        }}
      >
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
      </motion.g>
    </motion.svg>
  );
}

export function AnimatedArchiveIcon({
  className = 'h-3.5 w-3.5',
  busy = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={busy ? 'busy' : 'rest'}
    >
      <motion.path
        d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.04, transition: SPRING },
          busy: {
            scale: [1, 1.06, 1],
            transition: { repeat: Infinity, duration: 0.9 },
          },
        }}
        style={{ transformOrigin: '12px 12px' }}
      />
      <motion.g
        variants={{
          rest: { y: 0 },
          hover: { y: -1.2, transition: SPRING },
          busy: {
            y: [-1, 1.5, -1],
            transition: { repeat: Infinity, duration: 0.8 },
          },
        }}
      >
        <circle cx="15" cy="13" r="1" />
        <path d="M15 9v2" />
        <path d="M15 15v2" />
      </motion.g>
    </motion.svg>
  );
}

export function AnimatedCompassIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'active' : 'rest'}
    >
      <circle cx="12" cy="12" r="10" />
      <motion.polygon
        points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
        variants={{
          rest: { rotate: 0 },
          hover: { rotate: 45, transition: SPRING },
          active: {
            rotate: [0, 22, -12, 0],
            transition: { repeat: Infinity, duration: 3.2, ease: 'easeInOut' },
          },
        }}
        style={{ transformOrigin: '12px 12px' }}
      />
    </motion.svg>
  );
}

export function AnimatedCopyCheckIcon({
  copied = false,
  className = 'h-3.5 w-3.5',
}: {
  copied?: boolean;
  className?: string;
}) {
  if (copied) {
    return (
      <motion.svg
        key="checked"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        initial={{ scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={SPRING}
      >
        <motion.path
          d="M20 6 9 17l-5-5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      key="copy"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
    >
      <motion.rect
        width="14"
        height="14"
        x="8"
        y="8"
        rx="2"
        ry="2"
        variants={{
          rest: { x: 0, y: 0 },
          hover: { x: 1, y: 1, transition: SPRING },
        }}
      />
      <motion.path
        d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
        variants={{
          rest: { x: 0, y: 0 },
          hover: { x: -1, y: -1, transition: SPRING },
        }}
      />
    </motion.svg>
  );
}

export function AnimatedCodeIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.polyline
        points="18 16 22 12 18 8"
        variants={{ rest: { x: 0 }, hover: { x: 1.5, transition: SPRING } }}
      />
      <motion.polyline
        points="6 8 2 12 6 16"
        variants={{ rest: { x: 0 }, hover: { x: -1.5, transition: SPRING } }}
      />
      <motion.path
        d="m14.5 4-5 16"
        variants={{ rest: { rotate: 0 }, hover: { rotate: -6, transition: SPRING } }}
        style={{ transformOrigin: '12px 12px' }}
      />
    </motion.svg>
  );
}

export function AnimatedExpandIcon({ className = 'h-3.5 w-3.5' }: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
    >
      <motion.g variants={{ rest: { x: 0, y: 0 }, hover: { x: 1.5, y: -1.5, transition: SPRING } }}>
        <polyline points="15 3 21 3 21 9" />
        <line x1="21" x2="14" y1="3" y2="10" />
      </motion.g>
      <motion.g variants={{ rest: { x: 0, y: 0 }, hover: { x: -1.5, y: 1.5, transition: SPRING } }}>
        <polyline points="9 21 3 21 3 15" />
        <line x1="3" x2="10" y1="21" y2="14" />
      </motion.g>
    </motion.svg>
  );
}

export function AnimatedBookIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <path d="M12 7v14" />
      <motion.path
        d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
        variants={{
          rest: { scaleX: 1 },
          hover: { scaleX: 1.05, transition: SPRING },
        }}
        style={{ transformOrigin: '12px 12px' }}
      />
    </motion.svg>
  );
}

export function AnimatedPaletteIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.g
        variants={{
          rest: { rotate: 0 },
          hover: { rotate: -10, transition: SPRING },
        }}
        style={{ transformOrigin: '12px 12px' }}
      >
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </motion.g>
    </motion.svg>
  );
}

export function AnimatedShapesIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.path
        d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"
        variants={{ rest: { y: 0 }, hover: { y: -1.2, transition: SPRING } }}
      />
      <motion.rect
        x="3"
        y="14"
        width="7"
        height="7"
        rx="1"
        variants={{ rest: { rotate: 0 }, hover: { rotate: -6, transition: SPRING } }}
        style={{ transformOrigin: '6.5px 17.5px' }}
      />
      <motion.circle
        cx="17.5"
        cy="17.5"
        r="3.5"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.1, transition: SPRING } }}
        style={{ transformOrigin: '17.5px 17.5px' }}
      />
    </motion.svg>
  );
}

export function AnimatedLayoutGridIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.rect
        width="7"
        height="7"
        x="3"
        y="3"
        rx="1"
        variants={{ rest: { scale: 1 }, hover: { scale: 0.9, transition: SPRING } }}
      />
      <motion.rect
        width="7"
        height="7"
        x="14"
        y="3"
        rx="1"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.08, transition: SPRING } }}
      />
      <motion.rect
        width="7"
        height="7"
        x="14"
        y="14"
        rx="1"
        variants={{ rest: { scale: 1 }, hover: { scale: 0.9, transition: SPRING } }}
      />
      <motion.rect
        width="7"
        height="7"
        x="3"
        y="14"
        rx="1"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.08, transition: SPRING } }}
      />
    </motion.svg>
  );
}

export function AnimatedShareIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.circle
        cx="18"
        cy="5"
        r="3"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.15, transition: SPRING } }}
      />
      <circle cx="6" cy="12" r="3" />
      <motion.circle
        cx="18"
        cy="19"
        r="3"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.15, transition: SPRING } }}
      />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </motion.svg>
  );
}

export function AnimatedImageIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.circle
        cx="9"
        cy="9"
        r="2"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.2, transition: SPRING } }}
      />
      <motion.path
        d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
        variants={{ rest: { y: 0 }, hover: { y: -1, transition: SPRING } }}
      />
    </motion.svg>
  );
}

export function AnimatedLayersIcon({
  className = 'h-4 w-4',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.path
        d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"
        variants={{ rest: { y: 0 }, hover: { y: -1.4, transition: SPRING } }}
      />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <motion.path
        d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"
        variants={{ rest: { y: 0 }, hover: { y: -0.5, transition: SPRING } }}
      />
    </motion.svg>
  );
}

export function AnimatedGridIcon({
  className = 'h-3.5 w-3.5',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'hover' : 'rest'}
    >
      <motion.rect
        width="18"
        height="18"
        x="3"
        y="3"
        rx="2"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.04, transition: SPRING } }}
        style={{ transformOrigin: '12px 12px' }}
      />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
    </motion.svg>
  );
}

export function AnimatedPrinterIcon({ className = 'h-3.5 w-3.5' }: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
    >
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
      <motion.rect
        x="6"
        y="14"
        width="12"
        height="8"
        rx="1"
        variants={{ rest: { y: 0 }, hover: { y: 1.5, transition: SPRING } }}
      />
    </motion.svg>
  );
}

export function AnimatedZapIcon({
  className = 'h-6 w-6',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'active' : 'rest'}
    >
      <motion.path
        d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
        variants={{
          rest: { scale: 1, rotate: 0 },
          hover: { scale: 1.14, rotate: -6, transition: SPRING },
          active: {
            scale: [1, 1.12, 1],
            transition: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' },
          },
        }}
        style={{ transformOrigin: '12px 12px' }}
      />
    </motion.svg>
  );
}

export function AnimatedSparklesIcon({
  className = 'h-6 w-6',
  active = false,
}: AnimatedIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
      animate={active ? 'active' : 'rest'}
    >
      <motion.path
        d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
        variants={{
          rest: { scale: 1, rotate: 0 },
          hover: { scale: 1.1, rotate: 12, transition: SPRING },
          active: {
            scale: [1, 1.1, 1],
            rotate: [0, 8, 0],
            transition: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
          },
        }}
        style={{ transformOrigin: '12px 12px' }}
      />
      <motion.path
        d="M20 3v4"
        variants={{ rest: { opacity: 0.7 }, hover: { opacity: 1, scale: 1.2 } }}
      />
      <motion.path
        d="M22 5h-4"
        variants={{ rest: { opacity: 0.7 }, hover: { opacity: 1, scale: 1.2 } }}
      />
    </motion.svg>
  );
}

export function AnimatedArrowIcon({
  direction = 'right',
  className = 'h-3.5 w-3.5',
}: {
  direction?: 'left' | 'right';
  className?: string;
}) {
  const delta = direction === 'right' ? 2 : -2;
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="rest"
      whileHover="hover"
    >
      <motion.g variants={{ rest: { x: 0 }, hover: { x: delta, transition: SPRING } }}>
        {direction === 'right' ? (
          <>
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </>
        ) : (
          <>
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </>
        )}
      </motion.g>
    </motion.svg>
  );
}
