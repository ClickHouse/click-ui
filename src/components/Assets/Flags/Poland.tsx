import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Poland = (props: SVGAssetProps) => {
  const uid = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={30}
      height={20}
      fill="none"
      viewBox="0 0 30 20"
      {...props}
    >
      <g
        fillRule="evenodd"
        clipPath={`url(#${uid}-Poland__a)`}
        clipRule="evenodd"
      >
        <path
          fill="#fff"
          d="M30 20H0V0H30V20Z"
        />
        <path
          fill="#DC143C"
          d="M30 20H0V10H30V20Z"
        />
      </g>
      <defs>
        <clipPath id={`${uid}-Poland__a`}>
          <rect
            width={30}
            height={20}
            fill="#fff"
            rx={1}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export default Poland;
