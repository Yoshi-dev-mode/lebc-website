import { IS_CHRISTMAS_SEASON } from "@/data/church";

/**
 * Crisp geometric vector Christmas decorations matching LEBC's Warm Candlelight
 * Sanctuary palette (#0a2315 pine, #137a26/#1cb537 emerald, #982027 berry crimson,
 * #c6922e/#e9c770 starlight gold, #fcfaf5 candlelight ivory).
 * All elements are purely decorative (aria-hidden, pointer-events-none) and
 * toggled cleanly via IS_CHRISTMAS_SEASON in src/data/church.ts.
 */

export function ChristmasHat({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Crimson hat body */}
      <path
        d="M8 29C9.5 14 19 6 33 7.5C37 8 40.5 11.5 41.5 15.5L36.5 17C34.5 13 30.5 12 27.5 14.5C24.5 17 24.5 23 25.5 29H8Z"
        fill="#982027"
      />
      {/* Subtle darker fold for depth */}
      <path
        d="M27.5 14.5C29.5 12.8 32 12.8 33.8 14C31.5 14 29 15.8 27.5 19.5C26 23 26.2 26.5 26.5 29H24.5C23.7 23.2 24.3 17.2 27.5 14.5Z"
        fill="#7c181e"
      />
      {/* Subtle ivory rim highlight */}
      <rect
        x="4"
        y="26"
        width="26"
        height="8"
        rx="4"
        fill="#fcfaf5"
        stroke="#e2dccf"
        strokeWidth="1.2"
      />
      {/* Pom-pom */}
      <circle
        cx="41"
        cy="17"
        r="4.5"
        fill="#fcfaf5"
        stroke="#e2dccf"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const HEADER_FLAKES = [
  { left: "6%", size: 4, duration: 8.5, delay: -1.5, opacity: 0.7 },
  { left: "16%", size: 3, duration: 10.5, delay: -4, opacity: 0.55 },
  { left: "27%", size: 4.5, duration: 9, delay: -2.5, opacity: 0.65 },
  { left: "38%", size: 3, duration: 11.5, delay: -6.5, opacity: 0.5 },
  { left: "48%", size: 3.5, duration: 8, delay: -0.8, opacity: 0.6 },
  { left: "59%", size: 4, duration: 9.8, delay: -5.2, opacity: 0.65 },
  { left: "70%", size: 3, duration: 11, delay: -3.1, opacity: 0.55 },
  { left: "81%", size: 4.5, duration: 8.8, delay: -7.4, opacity: 0.65 },
  { left: "92%", size: 3.5, duration: 10.2, delay: -2.1, opacity: 0.6 },
] as const;

export function HeaderSnowOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Delicate scalloped frost drift along top edge of header */}
      <svg
        viewBox="0 0 1440 16"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-3.5 opacity-90"
      >
        <path
          d="M0,0 L1440,0 L1440,7 Q1410,13 1380,6 Q1340,14 1300,7 Q1255,15 1210,6 Q1165,13 1120,7 Q1070,15 1020,6 Q970,14 920,7 Q875,15 825,6 Q775,13 725,7 Q675,15 625,6 Q575,13 525,7 Q475,15 425,6 Q375,14 325,7 Q275,15 225,6 Q175,13 125,7 Q75,15 30,6 Q12,11 0,7 Z"
          fill="#e6eef2"
        />
        <path
          d="M0,0 L1440,0 L1440,4 Q1410,9 1380,3.5 Q1340,10 1300,4 Q1255,11 1210,3.5 Q1165,9 1120,4 Q1070,11 1020,3.5 Q970,10 920,4 Q875,11 825,3.5 Q775,9 725,4 Q675,11 625,3.5 Q575,9 525,4 Q475,11 425,3.5 Q375,10 325,4 Q275,11 225,3.5 Q175,9 125,4 Q75,11 30,3.5 Q12,8 0,4 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Subtle falling winter dots visible over warm ivory header */}
      {HEADER_FLAKES.map((f, idx) => (
        <span
          key={idx}
          className="header-snow-mote"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Full-width sculpted fluffy snow bank + subtle white pine silhouettes
 * resting along the top ridge of the evergreen Christmas navbar ribbon.
 */
export function ChristmasHeaderSnowBank() {
  if (!IS_CHRISTMAS_SEASON) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-0 left-0 right-0 h-5 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {/* Soft icy shadow contour beneath snow bank */}
        <path
          d="M0,0 L1440,0 L1440,12 Q1405,22 1365,12 Q1320,24 1275,11 Q1225,25 1175,13 Q1125,22 1080,10 Q1030,24 980,12 Q930,21 885,11 Q830,24 780,12 Q725,22 675,10 Q625,25 570,12 Q520,22 475,11 Q425,24 375,12 Q325,21 275,10 Q220,24 170,12 Q120,22 70,11 Q35,20 0,13 Z"
          fill="#cfe2ed"
        />
        {/* Sculpted fluffy snow ridge */}
        <path
          d="M0,0 L1440,0 L1440,8.5 Q1405,17.5 1365,8 Q1320,19 1275,7 Q1225,20 1175,9 Q1125,17 1080,6.5 Q1030,19 980,8 Q930,16 885,7.5 Q830,19 780,8.5 Q725,17 675,6.5 Q625,20 570,8.5 Q520,17 475,7.5 Q425,19 375,8 Q325,16.5 275,7 Q220,19 170,8 Q120,17.5 70,7 Q35,16 0,9 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}

/**
 * Luminous falling snowflakes tailored for the dark evergreen Christmas header.
 */
export function HeaderDarkSnowOverlay() {
  if (!IS_CHRISTMAS_SEASON) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {HEADER_FLAKES.map((f, idx) => (
        <span
          key={idx}
          className="header-snow-mote-light"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: Math.min(0.9, f.opacity + 0.15),
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Crisp glistening icicle fringe hanging gently beneath the evergreen
 * Christmas header ribbon (never blocks clicks).
 */
export function ChristmasHeaderIcicles() {
  if (!IS_CHRISTMAS_SEASON) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-full left-0 right-0 h-6 sm:h-7 overflow-hidden drop-shadow-[0_2px_2px_rgba(8,44,20,0.16)]"
    >
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          d="M0,0 L1440,0 L1440,5 Q1425,8 1420,5 L1412,21 Q1410,24 1408,21 L1401,5 Q1388,8 1378,5 L1372,15 Q1370,18 1368,15 L1362,5 Q1342,9 1326,5 L1318,28 Q1315,32 1312,28 L1304,5 Q1286,7 1272,5 L1266,14 Q1264,16 1262,14 L1256,5 Q1232,9 1212,5 L1205,22 Q1203,25 1201,22 L1194,5 Q1174,8 1156,5 L1148,17 Q1146,20 1144,17 L1137,5 Q1112,8 1090,5 L1082,29 Q1079,33 1076,29 L1068,5 Q1046,8 1026,5 L1020,14 Q1018,16 1016,14 L1010,5 Q985,9 964,5 L956,22 Q954,25 952,22 L945,5 Q924,8 906,5 L898,17 Q896,20 894,17 L887,5 Q864,8 844,5 L836,27 Q833,31 830,27 L822,5 Q800,8 780,5 L774,14 Q772,17 770,14 L764,5 Q738,9 718,5 L710,24 Q707,28 704,24 L696,5 Q676,8 656,5 L649,15 Q647,18 645,15 L638,5 Q614,9 594,5 L586,29 Q583,33 580,29 L572,5 Q550,8 530,5 L524,14 Q522,17 520,14 L514,5 Q490,8 468,5 L460,21 Q458,24 456,21 L449,5 Q428,8 408,5 L401,16 Q399,19 397,16 L390,5 Q366,9 346,5 L338,27 Q335,31 332,27 L324,5 Q300,8 280,5 L274,14 Q272,16 270,14 L264,5 Q240,8 218,5 L210,23 Q208,26 206,23 L199,5 Q178,8 158,5 L151,16 Q149,19 147,16 L140,5 Q116,9 96,5 L88,28 Q85,32 82,28 L74,5 Q54,8 36,5 L29,17 Q27,20 25,17 L18,5 Q8,8 0,5 Z"
          fill="#ffffff"
          stroke="#b9d6e6"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

interface ChristmasTreeProps {
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  className?: string;
}

const TREE_SIZES = {
  sm: "w-7 h-9",
  md: "w-11 h-14",
  lg: "w-16 h-20",
} as const;

export function ChristmasTree({
  size = "md",
  variant = "light",
  className = "",
}: ChristmasTreeProps) {
  const isDark = variant === "dark";
  const foliageTop = isDark ? "#2f9f46" : "#1cb537";
  const foliageMid = isDark ? "#1e7a33" : "#137a26";
  const foliageBot = isDark ? "#135524" : "#0b4620";
  const starColor = isDark ? "#f1d58a" : "#c6922e";
  const trunkColor = isDark ? "#7c4a26" : "#6d4020";

  return (
    <svg
      viewBox="0 0 64 82"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${TREE_SIZES[size]} ${className}`}
    >
      {/* 4-point star topper */}
      <path
        d="M32 2L34.3 8.7L41 11L34.3 13.3L32 20L29.7 13.3L23 11L29.7 8.7L32 2Z"
        fill={starColor}
      />
      {/* Trunk */}
      <rect x="27" y="68" width="10" height="11" rx="1.5" fill={trunkColor} />
      {/* Bottom tier */}
      <path d="M32 36L56 69H8L32 36Z" fill={foliageBot} />
      {/* Middle tier */}
      <path d="M32 24L50 51H14L32 24Z" fill={foliageMid} />
      {/* Top tier */}
      <path d="M32 14L44 34H20L32 14Z" fill={foliageTop} />
      {/* Tasteful crimson & starlight gold ornaments */}
      <circle cx="28" cy="29" r="2.2" fill="#fcfaf5" />
      <circle cx="36" cy="40" r="2.5" fill="#982027" />
      <circle cx="24" cy="46" r="2.4" fill={starColor} />
      <circle cx="42" cy="60" r="2.6" fill={starColor} />
      <circle cx="21" cy="61" r="2.5" fill="#982027" />
      <circle cx="33" cy="56" r="2.2" fill="#fcfaf5" />
    </svg>
  );
}

export function PineTreeSkyline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 110"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute bottom-0 left-0 right-0 w-full h-24 sm:h-28 opacity-[0.16] ${className}`}
    >
      {/* Rolling winter hill */}
      <path
        d="M0 96 Q180 78 360 92 Q560 72 780 90 Q1000 74 1200 88 L1200 110 L0 110 Z"
        fill="#e9c770"
      />
      {/* Left pine cluster */}
      <g fill="#61c974">
        <path d="M46 28 L70 96 H22 Z" />
        <path d="M90 42 L110 96 H70 Z" />
        <path d="M138 52 L156 96 H120 Z" />
      </g>
      {/* Center-left distant trees */}
      <g fill="#e9c770" opacity="0.7">
        <path d="M292 54 L310 94 H274 Z" />
        <path d="M332 40 L354 94 H310 Z" />
      </g>
      {/* Center-right subtle grove */}
      <g fill="#61c974" opacity="0.85">
        <path d="M846 48 L866 94 H826 Z" />
        <path d="M888 32 L914 94 H862 Z" />
      </g>
      {/* Right pine cluster */}
      <g fill="#61c974">
        <path d="M1066 44 L1088 94 H1044 Z" />
        <path d="M1116 24 L1144 96 H1088 Z" />
        <path d="M1162 46 L1182 96 H1142 Z" />
      </g>
      {/* Tiny distant gold stars */}
      <g fill="#f1d58a" opacity="0.85">
        <circle cx="190" cy="24" r="2" />
        <circle cx="480" cy="18" r="1.8" />
        <circle cx="715" cy="28" r="2" />
        <circle cx="965" cy="20" r="1.8" />
      </g>
    </svg>
  );
}

export function ChristmasDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <span className="h-[1px] flex-1 bg-line" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#c6922e]" />
      <ChristmasTree size="sm" variant="light" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#c6922e]" />
      <span className="h-[1px] flex-1 bg-line" />
    </div>
  );
}

/**
 * Shared hidden SVG filter definitions that layer soft frosted snow caps
 * directly onto the upward-facing top edges of SnowHeading glyphs.
 * Never use `display: none` or `hidden` on this SVG — browsers ignore filters
 * inside non-rendered SVG subtrees.
 */
export function SnowTextFilterDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        {/* Light backgrounds: dark serif text with delicate frosted snow caps perched on top rims */}
        <filter
          id="lebc-snow-text-light"
          x="-8%"
          y="-25%"
          width="116%"
          height="150%"
          colorInterpolationFilters="sRGB"
        >
          {/* 1. Extract a crisp 1.5px sky-facing top rim */}
          <feOffset in="SourceAlpha" dx="0" dy="1.5" result="alphaDown" />
          <feComposite in="SourceAlpha" in2="alphaDown" operator="out" result="topEdge" />

          {/* 2. Shift upward above the letters and puff into smooth rounded snow caps */}
          <feOffset in="topEdge" dx="0" dy="-1.9" result="topLifted" />
          <feMorphology in="topLifted" operator="dilate" radius="0.8 0.7" result="puffyRaw" />
          <feGaussianBlur in="puffyRaw" stdDeviation="0.65" result="puffyBlur" />
          <feComponentTransfer in="puffyBlur" result="snowMask">
            <feFuncA type="linear" slope="4.5" intercept="-2.0" />
          </feComponentTransfer>

          {/* 3. Subtract the lower letter body so snow never washes out dark serif glyphs */}
          <feOffset in="SourceAlpha" dx="0" dy="1.2" result="letterBody" />
          <feComposite in="snowMask" in2="letterBody" operator="out" result="snowClean" />

          {/* 4. Subtle contact shadow cast onto the letter underneath */}
          <feOffset in="snowClean" dx="0" dy="1.0" result="shadowOffset" />
          <feGaussianBlur in="shadowOffset" stdDeviation="0.6" result="shadowBlur" />
          <feFlood floodColor="#091a10" floodOpacity="0.38" result="shadowColor" />
          <feComposite in="shadowColor" in2="shadowBlur" operator="in" result="shadowShape" />
          <feComposite in="shadowShape" in2="SourceAlpha" operator="in" result="shadowOnLetter" />

          {/* 5. Delicate cool frost outer rim so white snow separates cleanly from cream */}
          <feMorphology in="snowClean" operator="dilate" radius="0.4" result="rimExpanded" />
          <feGaussianBlur in="rimExpanded" stdDeviation="0.4" result="rimBlur" />
          <feFlood floodColor="#8aa5b8" floodOpacity="0.55" result="rimColor" />
          <feComposite in="rimColor" in2="rimBlur" operator="in" result="snowFrostRim" />

          {/* 6. Cool frosted snow body */}
          <feFlood floodColor="#dce8f1" floodOpacity="1" result="bodyColor" />
          <feComposite in="bodyColor" in2="snowClean" operator="in" result="snowBody" />

          {/* 7. Sunlit pure-white top dome highlight */}
          <feOffset in="snowClean" dx="0" dy="-0.9" result="hlOffset" />
          <feGaussianBlur in="hlOffset" stdDeviation="0.45" result="hlBlur" />
          <feFlood floodColor="#ffffff" floodOpacity="0.98" result="hlColor" />
          <feComposite in="hlColor" in2="hlBlur" operator="in" result="hlRaw" />
          <feComposite in="hlRaw" in2="snowClean" operator="in" result="snowHighlight" />

          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="shadowOnLetter" />
            <feMergeNode in="snowFrostRim" />
            <feMergeNode in="snowBody" />
            <feMergeNode in="snowHighlight" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Semantic heading wrapper that applies realistic frosted snow caps directly
 * onto the top edges of each letter when IS_CHRISTMAS_SEASON is enabled.
 */
export function SnowHeading({
  as = "h2",
  variant = "light",
  className = "",
  wrapperClassName = "",
  children,
}: {
  as?: "h1" | "h2";
  variant?: "light" | "dark";
  className?: string;
  wrapperClassName?: string;
  children: React.ReactNode;
}) {
  const Tag = as;
  const snowClass =
    IS_CHRISTMAS_SEASON && variant === "light" ? "snow-heading-light pt-1" : "";

  return (
    <div className={`relative ${wrapperClassName}`}>
      <Tag className={`${className} ${snowClass}`}>{children}</Tag>
    </div>
  );
}
