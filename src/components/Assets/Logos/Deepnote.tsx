import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Deepnote = (props: SVGAssetProps) => {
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
      <g clipPath={`url(#${uid}-clip0_472_6299)`}>
        <path
          d="M58 2H6C3.23858 2 1 4.23858 1 7V57C1 59.7614 3.23858 62 6 62H58C60.7614 62 63 59.7614 63 57V7C63 4.23858 60.7614 2 58 2Z"
          fill="#202328"
          stroke="#121416"
          strokeWidth="2"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18 47.6252H31.3856L38.915 44.8018L36.0916 33.7168L27.4118 34.658L18 47.6252Z"
          fill="#0076D4"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M31.3859 47.6253C31.3859 47.6253 35.6175 45.3927 36.4007 41.4371C37.1837 37.4815 33.3187 34.6581 27.4121 34.6581C27.4121 34.5535 32.5975 27.3379 32.5975 27.3379L45.1899 27.7037L42.3971 42.4509L37.1837 46.5237L31.3859 47.6253Z"
          fill="#002868"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18 30.475C22.084 24.4308 24.3736 21.042 28.4576 14.9978C28.4576 14.9978 28.714 15.0003 29.2942 14.9978C33.3934 14.9804 50 15.7929 50 30.386C50 47.0442 31.3856 47.6252 31.3856 47.6252C31.3856 47.6252 39.1588 46.1368 39.1588 38.7504C39.1588 31.364 32.1384 30.475 27.621 30.475C23.1034 30.475 18 30.475 18 30.475Z"
          fill="#00A9FF"
        />
      </g>
      <defs>
        <clipPath id={`${uid}-clip0_472_6299`}>
          <rect
            width="64"
            height="62"
            fill="white"
            transform="translate(0 1)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Deepnote;
