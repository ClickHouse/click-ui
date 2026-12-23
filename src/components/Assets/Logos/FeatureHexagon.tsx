import { useId } from 'react';
import type { SVGAssetProps } from '@/types';

const FeatureHexagonDark = (props: SVGAssetProps) => {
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
      <g filter={`url(#${uid}-filter0_dd_17_268)`}>
        <path
          d="M30.3426 7.86467C31.3746 7.29693 32.6254 7.29693 33.6574 7.86467L52.7354 18.3598C53.8341 18.9642 54.5167 20.1187 54.5167 21.3727V42.0803C54.5167 43.3342 53.8341 44.4888 52.7354 45.0932L33.6574 55.5883C32.6254 56.156 31.3746 56.156 30.3426 55.5883L11.2646 45.0932C10.1659 44.4888 9.48334 43.3342 9.48334 42.0803V21.3727C9.48334 20.1187 10.1659 18.9642 11.2646 18.3598L30.3426 7.86467Z"
          fill={`url(#${uid}-paint0_linear_17_268)`}
        />
        <path
          d="M52.9429 17.9825L33.865 7.4874C32.7037 6.84857 31.2963 6.84857 30.135 7.4874L11.0571 17.9825C9.8208 18.6626 9.05275 19.9617 9.05275 21.3727V42.0803C9.05275 43.4912 9.8208 44.7903 11.0571 45.4704L30.135 55.9655C31.2963 56.6044 32.7037 56.6044 33.865 55.9655L52.9429 45.4704C54.1792 44.7903 54.9473 43.4912 54.9473 42.0803V21.3727C54.9473 19.9617 54.1792 18.6626 52.9429 17.9825Z"
          stroke={`url(#${uid}-paint1_linear_17_268)`}
          strokeWidth="0.861177"
        />
      </g>
      <path
        d="M32.7258 14.1448L47.3754 22.2038C47.9248 22.506 48.2661 23.0833 48.2661 23.7103V39.5457C48.2661 40.1727 47.9248 40.75 47.3754 41.0522L32.7258 49.1112C32.2097 49.3951 31.5843 49.3951 31.0683 49.1112L16.4186 41.0522C15.8693 40.75 15.528 40.1727 15.528 39.5457V23.7103C15.528 23.0833 15.8693 22.506 16.4186 22.2038L31.0683 14.1448C31.5843 13.8609 32.2097 13.8609 32.7258 14.1448Z"
        fill={`url(#${uid}-paint2_linear_17_268)`}
        stroke="#1F1F1C"
        strokeWidth="3.43871"
      />
      <defs>
        <filter
          id={`${uid}-filter0_dd_17_268`}
          x="4.02408"
          y="4.86844"
          width="55.9518"
          height="59.4938"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood
            floodOpacity="0"
            result="BackgroundImageFix"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology
            radius="1.17969"
            operator="erode"
            in="SourceAlpha"
            result="effect1_dropShadow_17_268"
          />
          <feOffset dy="1.92593" />
          <feGaussianBlur stdDeviation="1.44444" />
          <feComposite
            in2="hardAlpha"
            operator="out"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0.6 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_17_268"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology
            radius="1.17969"
            operator="erode"
            in="SourceAlpha"
            result="effect2_dropShadow_17_268"
          />
          <feOffset dy="2.88889" />
          <feGaussianBlur stdDeviation="2.88889" />
          <feComposite
            in2="hardAlpha"
            operator="out"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0.6 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow_17_268"
            result="effect2_dropShadow_17_268"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect2_dropShadow_17_268"
            result="shape"
          />
        </filter>
        <linearGradient
          id={`${uid}-paint0_linear_17_268`}
          x1="13.5181"
          y1="6.95289"
          x2="25.2003"
          y2="18.0317"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FAFF69" />
          <stop
            offset="1"
            stopColor="#292929"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint1_linear_17_268`}
          x1="13.5181"
          y1="6.95289"
          x2="25.2003"
          y2="18.0317"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FAFF69" />
          <stop
            offset="1"
            stopColor="#292929"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint2_linear_17_268`}
          x1="17.0499"
          y1="11.7266"
          x2="26.4346"
          y2="20.6265"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FAFF69" />
          <stop
            offset="1"
            stopColor="#292929"
          />
        </linearGradient>
      </defs>
    </svg>
  );
};

const FeatureHexagonLight = (props: SVGAssetProps) => {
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
      <g filter={`url(#${uid}-filter0_dd_17_261)`}>
        <path
          d="M30.2287 7.01192C31.3263 6.38486 32.6737 6.38486 33.7713 7.01192L52.717 17.8351C53.8299 18.4709 54.5167 19.6542 54.5167 20.9358V42.517C54.5167 43.7986 53.8299 44.982 52.717 45.6177L33.7713 56.4409C32.6737 57.068 31.3263 57.068 30.2287 56.4409L11.283 45.6177C10.1701 44.982 9.48334 43.7986 9.48334 42.517V20.9358C9.48334 19.6542 10.1701 18.4709 11.283 17.8351L30.2287 7.01192Z"
          fill={`url(#${uid}-paint0_linear_17_261)`}
        />
        <path
          d="M52.9388 17.4469L33.9931 6.62366C32.758 5.91808 31.242 5.91808 30.0069 6.62366L11.0612 17.4469C9.80899 18.1622 9.03619 19.4937 9.03619 20.9358V42.517C9.03619 43.9591 9.80899 45.2906 11.0612 46.006L30.0069 56.8292C31.242 57.5347 32.758 57.5347 33.9931 56.8292L52.9388 46.006C54.191 45.2906 54.9638 43.9591 54.9638 42.517V20.9358C54.9638 19.4937 54.191 18.1622 52.9388 17.4469Z"
          stroke={`url(#${uid}-paint1_linear_17_261)`}
          strokeWidth="0.894299"
        />
      </g>
      <path
        d="M32.7827 13.5198L47.3001 21.8132C47.8565 22.1311 48.1999 22.7227 48.1999 23.3636V39.8853C48.1999 40.5261 47.8565 41.1177 47.3001 41.4356L32.7827 49.729C32.2339 50.0426 31.5602 50.0426 31.0114 49.729L16.494 41.4356C15.9375 41.1177 15.5941 40.5261 15.5941 39.8853V23.3636C15.5941 22.7227 15.9375 22.1311 16.494 21.8132L31.0114 13.5198C31.5602 13.2062 32.2339 13.2062 32.7827 13.5198Z"
        fill={`url(#${uid}-paint2_linear_17_261)`}
        stroke="white"
        strokeWidth="3.57097"
      />
      <defs>
        <filter
          id={`${uid}-filter0_dd_17_261`}
          x="3.81412"
          y="3.87241"
          width="56.3718"
          height="61.7081"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood
            floodOpacity="0"
            result="BackgroundImageFix"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology
            radius="1.22507"
            operator="erode"
            in="SourceAlpha"
            result="effect1_dropShadow_17_261"
          />
          <feOffset dy="3" />
          <feGaussianBlur stdDeviation="1.5" />
          <feComposite
            in2="hardAlpha"
            operator="out"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0.15 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_17_261"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology
            radius="1.22507"
            operator="erode"
            in="SourceAlpha"
            result="effect2_dropShadow_17_261"
          />
          <feOffset dy="3" />
          <feGaussianBlur stdDeviation="3" />
          <feComposite
            in2="hardAlpha"
            operator="out"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0 0.0823529 0 0 0 0.15 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow_17_261"
            result="effect2_dropShadow_17_261"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect2_dropShadow_17_261"
            result="shape"
          />
        </filter>
        <linearGradient
          id={`${uid}-paint0_linear_17_261`}
          x1="13.5181"
          y1="6.00001"
          x2="25.6168"
          y2="17.0488"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" />
          <stop
            offset="1"
            stopColor="#292929"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint1_linear_17_261`}
          x1="13.5181"
          y1="6.00001"
          x2="25.6168"
          y2="17.0488"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" />
          <stop
            offset="1"
            stopColor="#292929"
          />
        </linearGradient>
        <linearGradient
          id={`${uid}-paint2_linear_17_261`}
          x1="17.0499"
          y1="10.9575"
          x2="26.7692"
          y2="19.8334"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" />
          <stop
            offset="1"
            stopColor="#292929"
          />
        </linearGradient>
      </defs>
    </svg>
  );
};

const FeatureHexagon = ({ theme, ...props }: SVGAssetProps) => {
  if (theme === 'dark') {
    return <FeatureHexagonDark {...props} />;
  }

  return <FeatureHexagonLight {...props} />;
};

export default FeatureHexagon;
