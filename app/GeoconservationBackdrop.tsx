export const geoconservationFontFamily = 'Montserrat, Avenir, system-ui, sans-serif'

export default function GeoconservationBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1150 445"
      preserveAspectRatio="none"
      className="absolute inset-0 -z-10 h-full w-full"
    >
      <path
        fill="#aa401d"
        opacity=".48"
        d="M0 312 Q28 323 39 356 T99 390 L206 445 H0Z M315 445 Q419 388 493 426 T602 445Z M727 445 Q804 407 857 435 T922 445Z"
      />
      <g fill="none" stroke="#df7845" strokeWidth=".75" opacity=".2">
        {[0, 1, 2, 3, 4, 5].map((line) => (
          <g key={line}>
            <path transform={`translate(${line * 14} ${line * 8})`}
              d="M1148 60 C1081 88 1138 135 1066 159 S1024 228 1094 237 S1169 324 1088 331 S1066 423 969 408 Q942 408 918 454" />
            <path transform={`translate(${line * 11} ${-line * 12})`}
              d="M578 28 C658 -13 687 35 721 43 S831 66 878 -15" />
          </g>
        ))}
      </g>
    </svg>
  )
}
