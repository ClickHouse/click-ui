import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Vector = (props: SVGAssetProps) => {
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
      <g clipPath={`url(#${uid}-clip0_472_6325)`}>
        <path
          d="M32.2159 63.861L5 47.8958V15.9653L32.2159 0L59.4319 15.9653V47.8958L32.2159 63.861ZM8.8038 45.6456L32.1624 59.3608L55.5209 45.6456V18.2154L32.2159 4.50027L8.8038 18.2154V45.6456Z"
          fill={`url(#${uid}-paint0_linear_472_6325)`}
        />
        <path
          d="M43.9489 23.2515L34.4126 40.0203L37.52 45.485L50.1636 23.2515H43.9489ZM33.2876 23.2515L23.7513 40.0203L26.8586 45.485L39.5022 23.2515H33.2876ZM14.2686 23.2515L26.9122 45.485L30.0195 40.0203L20.4832 23.2515H14.2686ZM14.2686 23.2515L26.9122 45.485L30.0195 40.0203L20.4832 23.2515H14.2686ZM33.2876 23.2515L23.7513 40.0203L26.8586 45.485L39.5022 23.2515H33.2876Z"
          fill={`url(#${uid}-paint1_linear_472_6325)`}
        />
      </g>
      <defs>
        <linearGradient
          id={`${uid}-paint0_linear_472_6325`}
          x1="12.3611"
          y1="47.6906"
          x2="55.7707"
          y2="22.6279"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#10E7FF" />
          <stop
            offset="0.103"
            stopColor="#33D5FF"
          />
          <stop
            offset="0.255"
            stopColor="#60BDFF"
          />
          <stop
            offset="0.408"
            stopColor="#86AAFF"
          />
          <stop
            offset="0.56"
            stopColor="#A39AFF"
          />
          <stop
            offset="0.71"
            stopColor="#B790FF"
          />
          <stop
            offset="0.858"
            stopColor="#C489FF"
          />
          <stop
            offset="1"
            stopColor="#C887FF"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint1_linear_472_6325`}
          x1="21.8087"
          y1="35.2648"
          x2="44.7213"
          y2="22.036"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#10E7FF" />
          <stop
            offset="0.103"
            stopColor="#33D5FF"
          />
          <stop
            offset="0.255"
            stopColor="#60BDFF"
          />
          <stop
            offset="0.408"
            stopColor="#86AAFF"
          />
          <stop
            offset="0.56"
            stopColor="#A39AFF"
          />
          <stop
            offset="0.71"
            stopColor="#B790FF"
          />
          <stop
            offset="0.858"
            stopColor="#C489FF"
          />
          <stop
            offset="1"
            stopColor="#C887FF"
          />
        </linearGradient>
        <clipPath id={`${uid}-clip0_472_6325`}>
          <rect
            width="54.4319"
            height="64"
            fill="white"
            transform="translate(5)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Vector;
