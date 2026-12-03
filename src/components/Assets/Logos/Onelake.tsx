import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Onelake = (props: SVGAssetProps) => {
  const uid = useId();
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fill={`url(#${uid}-a)`}
        d="M29.794 42.276c6.857-3.959 9.115-12.89 5.04-19.946-4.074-7.056-12.937-9.567-19.795-5.607-6.86 3.96-9.117 12.89-5.042 19.947 4.074 7.056 12.94 9.566 19.797 5.606"
      ></path>
      <path
        fill={`url(#${uid}-b)`}
        d="M38.745 22.494c3.562-3.563 3.477-9.421-.19-13.085C34.89 5.744 29.03 5.66 25.47 9.224c-3.56 3.562-3.475 9.42.19 13.085 3.667 3.663 9.525 3.747 13.085.185"
      ></path>
      <path
        fill={`url(#${uid}-c)`}
        d="M34.905 55.625c11.86 0 21.473-9.615 21.473-21.475 0-11.858-9.613-21.472-21.473-21.472S13.432 22.29 13.432 34.15s9.613 21.474 21.473 21.474"
      ></path>
      <path
        fill={`url(#${uid}-d)`}
        fillRule="evenodd"
        d="M26.493 8.334C13.887 16.122 9.48 32.522 16.724 45.64q.732 1.334 1.593 2.549l.562.086 12.458 4.159 11.835-7.929c-1.982.063-10.225-4.616-15.613-14.84-6.75-12.81-3.966-18.727-1.054-21.331z"
        clipRule="evenodd"
      ></path>
      <path
        fill={`url(#${uid}-e)`}
        fillOpacity="0.2"
        fillRule="evenodd"
        d="M26.493 8.334C13.887 16.122 9.48 32.522 16.724 45.64q.732 1.334 1.593 2.549l.562.086 12.458 4.159 11.835-7.929c-1.982.063-10.225-4.616-15.613-14.84-6.75-12.81-3.966-18.727-1.054-21.331z"
        clipRule="evenodd"
      ></path>
      <path
        fill={`url(#${uid}-f)`}
        fillRule="evenodd"
        d="M51.237 48.096a21.55 21.55 0 0 0 4.547-8.886C53.65 33.114 45.06 31.398 40.36 36.17c-3.611 3.659-7.362 6.731-10.182 7.281C13.867 46.651 6.93 33.21 8.123 27.024a24.8 24.8 0 0 0 .062 9.662c2.745 13.453 15.87 22.128 29.322 19.382a24.8 24.8 0 0 0 10.908-5.225s.05-.038.068-.057a25 25 0 0 0 2.752-2.696z"
        clipRule="evenodd"
      ></path>
      <defs>
        <radialGradient
          id={`${uid}-c`}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(-22.81793 22.95374 -29.61208 -29.43688 47.988 2.595)"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.39"
            stopColor="#028FDC"
          ></stop>
          <stop
            offset="0.59"
            stopColor="#0078D4"
          ></stop>
          <stop
            offset="1"
            stopColor="#1A508B"
          ></stop>
        </radialGradient>
        <radialGradient
          id={`${uid}-d`}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="rotate(139.44 16.51 18.544)scale(29.1257 35.9369)"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.46"
            stopColor="#40D9FA"
          ></stop>
          <stop
            offset="0.9"
            stopColor="#0095E6"
          ></stop>
        </radialGradient>
        <radialGradient
          id={`${uid}-e`}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="rotate(96.16 5.481 19.082)scale(30.9057 21.9496)"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.77"
            stopOpacity="0"
          ></stop>
          <stop offset="1"></stop>
        </radialGradient>
        <radialGradient
          id={`${uid}-f`}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="rotate(85.97 -.771 40.589)scale(48.0936 87.6972)"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.1"
            stopColor="#BDF5FF"
          ></stop>
          <stop
            offset="0.47"
            stopColor="#40D9FA"
          ></stop>
        </radialGradient>
        <linearGradient
          id={`${uid}-a`}
          x1="51.417"
          x2="7.591"
          y1="22.816"
          y2="32.922"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.2"
            stopColor="#028FDC"
          ></stop>
          <stop
            offset="0.51"
            stopColor="#0078D4"
          ></stop>
          <stop
            offset="1"
            stopColor="#0B315B"
          ></stop>
        </linearGradient>
        <linearGradient
          id={`${uid}-b`}
          x1="54.525"
          x2="25.57"
          y1="36.401"
          y2="9.865"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.04"
            stopColor="#028FDC"
          ></stop>
          <stop
            offset="0.46"
            stopColor="#0078D4"
          ></stop>
          <stop
            offset="1"
            stopColor="#0B315B"
          ></stop>
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Onelake;
