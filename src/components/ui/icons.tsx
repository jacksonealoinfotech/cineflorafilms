import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** Studio "Cf" monogram: strokes take currentColor, sparkle and flourish take the accent. */
export function Monogram({
  strokeWidth = 4,
  ...props
}: IconProps & { strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 130 120" fill="none" aria-hidden="true" {...props}>
      <path
        d="M28 14L30.4 22.6L39 25L30.4 27.4L28 36L25.6 27.4L17 25L25.6 22.6L28 14Z"
        className="fill-accent"
      />
      <path
        d="M68 35C63 27 54 24 44 26C30 29 22 43 24 60C26 77 39 87 54 85C63 84 70 79 74 72"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M16 74C28 76 46 72 59 58C66 51 74 49 88 49"
        className="stroke-accent"
        strokeWidth={strokeWidth * 0.75}
        strokeLinecap="round"
      />
      <path
        d="M96 26C91 21 82 22 79 30C76 38 76 74 74 87C72 97 66 102 59 101"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="96" cy="27" r="3.5" className="fill-accent" />
    </svg>
  );
}

export const MONOGRAM_PATHS = {
  sparkle: 'M28 14L30.4 22.6L39 25L30.4 27.4L28 36L25.6 27.4L17 25L25.6 22.6L28 14Z',
  c: 'M68 35C63 27 54 24 44 26C30 29 22 43 24 60C26 77 39 87 54 85C63 84 70 79 74 72',
  swoosh: 'M16 74C28 76 46 72 59 58C66 51 74 49 88 49',
  f: 'M96 26C91 21 82 22 79 30C76 38 76 74 74 87C72 97 66 102 59 101',
} as const;

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.81.7 12.08c0 2 .52 3.95 1.52 5.67L.6 23.65l6.03-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03" />
    </svg>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8M9.6 15.6V8.4l6.2 3.6z" />
    </svg>
  );
}
