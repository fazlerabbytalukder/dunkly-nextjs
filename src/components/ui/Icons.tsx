import type { SVGProps } from 'react';

/** Webflow commerce cart icon (17×17), fill = currentColor */
export function CartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" aria-hidden {...props}>
      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <path
          fill="currentColor"
          fillRule="nonzero"
          d="M2.60592789,2 L0,2 L0,0 L4.39407211,0 L4.84288393,4 L16,4 L16,9.93844589 L3.76940945,12.3694378 L2.60592789,2 Z M15.5,17 C14.6715729,17 14,16.3284271 14,15.5 C14,14.6715729 14.6715729,14 15.5,14 C16.3284271,14 17,14.6715729 17,15.5 C17,16.3284271 16.3284271,17 15.5,17 Z M5.5,17 C4.67157288,17 4,16.3284271 4,15.5 C4,14.6715729 4.67157288,14 5.5,14 C6.32842712,14 7,14.6715729 7,15.5 C7,16.3284271 6.32842712,17 5.5,17 Z"
        />
      </g>
    </svg>
  );
}

/** Webflow commerce close "X" (16×16), fill #333 exactly like the original */
export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden {...props}>
      <polygon
        fill="#333333"
        points="6.23223305 8 0.616116524 13.6161165 2.38388348 15.3838835 8 9.76776695 13.6161165 15.3838835 15.3838835 13.6161165 9.76776695 8 15.3838835 2.38388348 13.6161165 0.616116524 8 6.23223305 2.38388348 0.616116524 0.616116524 2.38388348 6.23223305 8"
      />
    </svg>
  );
}

/** 9 half‑ellipse "scallops" (160×64 each) across 1440 — stretched with preserveAspectRatio="none" */
export const SCALLOP_PATH =
  'M0 64 A80 64 0 0 1 160 64 A80 64 0 0 1 320 64 A80 64 0 0 1 480 64 A80 64 0 0 1 640 64 A80 64 0 0 1 800 64 A80 64 0 0 1 960 64 A80 64 0 0 1 1120 64 A80 64 0 0 1 1280 64 A80 64 0 0 1 1440 64 L1440 65 L0 65 Z';
