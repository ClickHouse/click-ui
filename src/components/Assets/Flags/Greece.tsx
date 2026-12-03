import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Greece = (props: SVGAssetProps) => {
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
      <g clipPath={`url(#${uid}-Greece__a)`}>
        <path
          fill="#0D5EAF"
          fillRule="evenodd"
          d="M0 0H30V2.22083H0V0Z"
          clipRule="evenodd"
        />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M0 2.2207H30V4.4457H0V2.2207Z"
          clipRule="evenodd"
        />
        <path
          fill="#0D5EAF"
          fillRule="evenodd"
          d="M0 4.4458H30V6.66663H0V4.4458Z"
          clipRule="evenodd"
        />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M0 6.6665H30V8.88734H0V6.6665Z"
          clipRule="evenodd"
        />
        <path
          fill="#0D5EAF"
          d="M0 0H12.5016V11.1125H0V0Z"
        />
        <path
          fill="#0D5EAF"
          fillRule="evenodd"
          d="M0 8.8877H30V11.1127H0V8.8877Z"
          clipRule="evenodd"
        />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M0 11.1123H30V13.3331H0V11.1123Z"
          clipRule="evenodd"
        />
        <path
          fill="#0D5EAF"
          fillRule="evenodd"
          d="M0 13.3335H30V15.5543H0V13.3335Z"
          clipRule="evenodd"
        />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M0 15.5542H30V17.7792H0V15.5542ZM5.00195 0H7.50039V11.1125H5.00195V0Z"
          clipRule="evenodd"
        />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M0 4.4458H12.5016V6.66663H0V4.4458Z"
          clipRule="evenodd"
        />
        <path
          fill="#0D5EAF"
          d="M0 17.7793H30V20.0001H0V17.7793Z"
        />
      </g>
      <defs>
        <clipPath id={`${uid}-Greece__a`}>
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
export default Greece;
