/**
 * Apple English mark: an apple that is also a smiling speech bubble.
 * Three flat shapes and no fine detail, so it stays clear at 16px.
 * The same shapes are in app/icon.svg, public/favicon.svg and the PNG icons.
 */
const APPLE = "M32 17.5C36 14.6 40 13.6 43.6 14.2C52 15.4 58 23.4 58 34C58 48 48.6 59 36 59C31.6 59 27.6 58 24 56.2L11.6 60.6C10 61.2 8.6 59.7 9.2 58.1L12.4 48.6C8.4 44.4 6 39.4 6 34C6 23.4 12 15.4 20.4 14.2C24 13.6 28 14.6 32 17.5Z";
const LEAF = "M33 13C33 6.6 37.6 2 45 2C45 8.6 40.4 13 33 13Z";
const SMILE = "M20 34.5C22.5 43.5 41.5 43.5 44 34.5";

export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path d={APPLE} fill="#F23A42" />
      <path d={SMILE} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d={LEAF} fill="#2FB56A" />
    </svg>
  );
}
