/** Red notch mark used in section tags (20x20). */
export function MarkIcon({ color = "#e51e31" }: { color?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden>
      <path
        d="M 7.5 0 C 7.5 4.142 4.142 7.5 0 7.5 L 0 12.5 L 7.5 12.5 L 7.5 20 L 12.5 20 C 12.5 15.858 15.858 12.5 20 12.5 L 20 7.5 L 12.5 7.5 L 12.5 0 Z"
        fill={color}
      />
    </svg>
  );
}

/** Brand mark in the nav (25x32). */
export function BrandMark() {
  return (
    <svg viewBox="0 0 25 32" fill="none" aria-hidden>
      <g opacity="0.84">
        <path
          d="M9.375 3.33333C9.375 8.58003 5.17767 12.8333 0 12.8333V19.1667H9.375V28.6667H15.625C15.625 23.42 19.8223 19.1667 25 19.1667V12.8333H15.625V3.33333H9.375Z"
          fill="white"
        />
      </g>
    </svg>
  );
}

/** Pixel arrow in the footer (140x140). */
export function PixelArrow() {
  return (
    <svg viewBox="0 0 140 140" fill="none" aria-hidden>
      <path
        d="M108.182 63.6362L108.182 76.3635L101.818 76.3635L101.818 82.7271L95.4544 82.7271L95.4544 89.0907L89.0907 89.0907L89.0907 95.4544L82.7271 95.4544L82.7271 101.818L69.9998 101.818L69.9998 89.0907L76.3635 89.0907L76.3635 82.7271L82.7271 82.7271L82.7271 76.3635L25.4544 76.3635L25.4544 63.6362L82.7271 63.6362L82.7271 57.2726L76.3635 57.2726L76.3635 50.9089L69.9998 50.9089L69.9998 38.1816L82.7271 38.1816L82.7271 44.5453L89.0907 44.5453L89.0907 50.9089L95.4544 50.9089L95.4544 57.2726L101.818 57.2726L101.818 63.6362"
        fill="white"
      />
    </svg>
  );
}

/** Icon drawn from an SVG in /public/icons used as a mask, so it takes the background colour. */
export function MaskIcon({ name, className }: { name: string; className?: string }) {
  const url = `url(/icons/${name}.svg) center / contain no-repeat`;
  return <i className={className} style={{ WebkitMask: url, mask: url }} aria-hidden />;
}
