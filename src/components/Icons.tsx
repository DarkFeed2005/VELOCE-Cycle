--- src/components/Icons.tsx (原始)


+++ src/components/Icons.tsx (修改后)
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

/* Brand mark: spoked wheel */
export const WheelMark = (props: P) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="9.2" />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    <path d="M12 2.8v7.6M12 13.6v7.6M2.8 12h7.6M13.6 12h7.6M5.5 5.5l5.4 5.4M13.1 13.1l5.4 5.4M18.5 5.5l-5.4 5.4M10.9 13.1l-5.4 5.4" />
  </svg>
);

export const CartCrate = (props: P) => (
  <svg {...base(props)}>
    <path d="M4.5 8.5h15l-1.3 10a2 2 0 0 1-2 1.75H7.8a2 2 0 0 1-2-1.75Z" />
    <path d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" />
    <path d="M9.3 12.2v4M14.7 12.2v4" />
  </svg>
);

export const SearchIcon = (props: P) => (
  <svg {...base(props)}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.6 15.6 4.9 4.9" />
  </svg>
);

export const CloseIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const PlusIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 5.5v13M5.5 12h13" />
  </svg>
);

export const MinusIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M5.5 12h13" />
  </svg>
);

export const CheckIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="m4.5 12.5 5 5L19.5 7" />
  </svg>
);

export const TrashIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M4.5 6.5h15M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5M6.5 6.5l.8 12a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-12" />
    <path d="M10 10.5v6M14 10.5v6" />
  </svg>
);

export const ArrowRight = (props: P) => (
  <svg {...base(props)}>
    <path d="M4 12h15.5M14 6l6 6-6 6" />
  </svg>
);

export const ArrowLeft = (props: P) => (
  <svg {...base(props)}>
    <path d="M20 12H4.5M10 6l-6 6 6 6" />
  </svg>
);

export const ChevronDown = (props: P) => (
  <svg {...base(props)}>
    <path d="m5.5 9 6.5 6.5L18.5 9" />
  </svg>
);

export const ScaleIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 3.5v3M7.5 6.5h9" />
    <path d="M7.5 6.5 5 12.5a2.8 2.8 0 0 0 5 0L7.5 6.5ZM16.5 6.5 14 12.5a2.8 2.8 0 0 0 5 0l-2.5-6Z" />
    <path d="M12 6.5v11M8.5 20.5h7" />
  </svg>
);

export const CogIcon = (props: P) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 4.2v2.4M12 17.4v2.4M4.2 12h2.4M17.4 12h2.4M6.5 6.5l1.7 1.7M15.8 15.8l1.7 1.7M17.5 6.5l-1.7 1.7M8.2 15.8l-1.7 1.7" />
  </svg>
);

export const FrameIcon = (props: P) => (
  <svg {...base(props)}>
    <circle cx="5.5" cy="16.5" r="3" />
    <circle cx="18.5" cy="16.5" r="3" />
    <path d="M5.5 16.5 10 6.5h5.5l3 10M10 6.5 13 16.5h-7.5" />
    <path d="M14 4.5h3" />
  </svg>
);

export const BatteryIcon = (props: P) => (
  <svg {...base(props)}>
    <rect x="3" y="8" width="16" height="8" rx="2" />
    <path d="M21 10.5v3M6 10.8v2.4M9.3 10.8v2.4M12.6 10.8v2.4" />
  </svg>
);

export const StarIcon = (props: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 3.2 14.7 9l6.1.6-4.6 4.1 1.3 6-5.5-3.2L6.5 19.7l1.3-6L3.2 9.6 9.3 9 12 3.2Z" />
  </svg>
);

export const RulerIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="m3.5 16.5 13-13 4 4-13 13-4-4Z" />
    <path d="m7 13 1.8 1.8M10 10l1.8 1.8M13 7l1.8 1.8" />
  </svg>
);

export const WrenchIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M14.2 6.3a4 4 0 0 1 5-5l-2.8 2.8.7 2.8 2.8.7L22.7 4.8a4 4 0 0 1-5 5L8.5 19a2 2 0 1 1-2.9-2.9l8.6-9.8Z" />
    <path d="m4 20 .01-.01" />
  </svg>
);

export const LoopIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M20 12a8 8 0 1 1-2.3-5.6" />
    <path d="M18 2.8v3.7h-3.7" />
  </svg>
);

export const CrateIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16V8Z" />
    <path d="M3.5 8 12 12.5 20.5 8M12 12.5v8" />
  </svg>
);

export const PinIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 21s-6.5-5.6-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10.4" r="2.2" />
  </svg>
);

export const ClockIcon = (props: P) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5.3l3.4 2" />
  </svg>
);

export const MailIcon = (props: P) => (
  <svg {...base(props)}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4.5 7.5 7.5 6 7.5-6" />
  </svg>
);
