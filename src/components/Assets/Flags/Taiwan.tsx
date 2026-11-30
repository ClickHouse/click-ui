import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Taiwan = (props: SVGAssetProps) => {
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
      <g clipPath={`url(#${uid}-Taiwan__a)`}>
        <path
          fill="red"
          d="M0 0H30V20H0V0Z"
        />
        <path
          fill="#000095"
          d="M0 0H15V10H0V0Z"
        />
        <path
          fill="#fff"
          d="M7.5 1.25L8.5 5L7.5 8.75L6.5 5L7.5 1.25ZM3.75 5L7.5 6L11.25 5L7.5 4L3.75 5Z"
        />
        <path
          fill="#fff"
          d="M9.37455 1.75244L8.36557 5.50004L5.62455 8.24763L6.63352 4.50004L9.37455 1.75244ZM4.25195 3.12504L6.99955 5.86606L10.7471 6.87504L7.99955 4.13401L4.25195 3.12504Z"
        />
        <path
          fill="#fff"
          d="M10.748 3.12504L8.00045 5.86606L4.25286 6.87504L7.00045 4.13401L10.748 3.12504ZM5.62545 1.75244L6.63443 5.50004L9.37545 8.24763L8.36648 4.50004L5.62545 1.75244Z"
        />
        <path
          fill="#fff"
          d="M7.5 7C8.60457 7 9.5 6.10457 9.5 5C9.5 3.89543 8.60457 3 7.5 3C6.39543 3 5.5 3.89543 5.5 5C5.5 6.10457 6.39543 7 7.5 7Z"
        />
        <path
          fill="#000095"
          d="M9.375 5C9.375 3.96447 8.53553 3.125 7.5 3.125C6.46447 3.125 5.625 3.96447 5.625 5C5.625 6.03553 6.46447 6.875 7.5 6.875C8.53553 6.875 9.375 6.03553 9.375 5ZM9.625 5C9.625 6.1736 8.6736 7.125 7.5 7.125C6.32639 7.125 5.375 6.1736 5.375 5C5.375 3.82639 6.32639 2.875 7.5 2.875C8.6736 2.875 9.625 3.82639 9.625 5Z"
        />
      </g>
      <defs>
        <clipPath id={`${uid}-Taiwan__a`}>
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
export default Taiwan;
