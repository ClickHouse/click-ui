import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const Datagrip = (props: SVGAssetProps) => {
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
      <g clipPath={`url(#${uid}-clip0_472_6308)`}>
        <path
          d="M59.8855 9.96582L63.9998 36.1144L48.457 45.1658L45.5312 30.3544L59.8855 9.96582Z"
          fill="#9775F8"
        />
        <path
          d="M59.8859 9.96571L37.0287 0L17.7373 16L45.5316 30.3543L59.8859 9.96571Z"
          fill={`url(#${uid}-paint0_linear_472_6308)`}
        />
        <path
          d="M43.246 63.9999L16.4574 27.9771L8.50311 33.2799L0.548828 57.1428L43.246 63.9999Z"
          fill={`url(#${uid}-paint1_linear_472_6308)`}
        />
        <path
          d="M48.2743 45.8055L29.5314 33.4627L0 29.5312L43.2457 63.9998L48.2743 45.8055Z"
          fill={`url(#${uid}-paint2_linear_472_6308)`}
        />
        <path
          d="M0 0.457031V29.5313L55.5886 48.6399L59.8857 9.9656L0 0.457031Z"
          fill={`url(#${uid}-paint3_linear_472_6308)`}
        />
        <path
          d="M51.7481 12.2515H12.251V51.7486H51.7481V12.2515Z"
          fill="black"
        />
        <path
          d="M16.2734 17.3716H22.6734C27.7934 17.3716 31.3592 20.9373 31.3592 25.5087V25.6002C31.3592 30.1716 27.7934 33.7373 22.6734 33.7373H16.2734V17.3716ZM19.8392 20.663V30.5373H22.582C25.5077 30.5373 27.5192 28.5259 27.5192 25.6916V25.6002C27.5192 22.6744 25.5077 20.663 22.582 20.663H19.8392Z"
          fill="white"
        />
        <path
          d="M31.999 25.6C31.999 20.9372 35.6562 17.0972 40.5933 17.0972C43.519 17.0972 45.3476 17.92 46.9933 19.3829L44.7076 22.1257C43.4276 21.0286 42.3305 20.48 40.4105 20.48C37.759 20.48 35.7476 22.7657 35.7476 25.6C35.7476 28.6172 37.759 30.8115 40.6847 30.8115C41.9647 30.8115 43.1533 30.4457 44.0676 29.8057V27.4286H40.4105V24.32H47.5419V31.4515C45.8962 32.9143 43.519 34.0115 40.5933 34.0115C35.4733 34.0115 31.999 30.4457 31.999 25.6Z"
          fill="white"
        />
        <path
          d="M30.7196 44.3428H15.9082V46.8113H30.7196V44.3428Z"
          fill="white"
        />
      </g>
      <defs>
        <linearGradient
          id={`${uid}-paint0_linear_472_6308`}
          x1="37.5485"
          y1="16.1305"
          x2="42.5333"
          y2="3.70807"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9775F8" />
          <stop
            offset="0.9516"
            stopColor="#22D88F"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint1_linear_472_6308`}
          x1="15.6046"
          y1="33.1528"
          x2="22.0768"
          y2="61.353"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9775F8" />
          <stop
            offset="0.2142"
            stopColor="#689CCE"
          />
          <stop
            offset="0.423"
            stopColor="#42BDAC"
          />
          <stop
            offset="0.5897"
            stopColor="#2BD197"
          />
          <stop
            offset="0.6935"
            stopColor="#22D88F"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint2_linear_472_6308`}
          x1="4.48"
          y1="31.1135"
          x2="60.5617"
          y2="62.0781"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.0752688"
            stopColor="#22D88F"
          />
          <stop
            offset="0.7204"
            stopColor="#9775F8"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint3_linear_472_6308`}
          x1="0"
          y1="24.5485"
          x2="56.3621"
          y2="24.5485"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.0752688"
            stopColor="#22D88F"
          />
          <stop
            offset="0.2658"
            stopColor="#5AB0B4"
          />
          <stop
            offset="0.5645"
            stopColor="#B86CF2"
          />
          <stop
            offset="1"
            stopColor="#FF59E6"
          />
        </linearGradient>
        <clipPath id={`${uid}-clip0_472_6308`}>
          <rect
            width="64"
            height="64"
            fill="white"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Datagrip;
