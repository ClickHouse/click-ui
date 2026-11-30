import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Text_Slash = (props: SVGAssetProps) => {
  const uid = useId();
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath={`url(#${uid}-clip0_12066_12491)`}>
        <path
          d="M4.5 3.75L19.5 20.25"
          stroke="#161517"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 18.75H15"
          stroke="#161517"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 12V18.75"
          stroke="#161517"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 5.25V7.54031"
          stroke="#161517"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.91797 5.25H18.7502V8.25"
          stroke="#161517"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.25 8.25V5.25H5.86406"
          stroke="#161517"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id={`${uid}-clip0_12066_12491`}>
          <rect
            width="24"
            height="24"
            fill="white"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Text_Slash;
