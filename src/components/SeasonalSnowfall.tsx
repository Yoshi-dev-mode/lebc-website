const MOTES = [
  { left: "4%", size: 4, duration: 19, delay: -2, opacity: 0.34 },
  { left: "11%", size: 3, duration: 24, delay: -9, opacity: 0.26 },
  { left: "18%", size: 5, duration: 21, delay: -5, opacity: 0.22 },
  { left: "26%", size: 3, duration: 26, delay: -14, opacity: 0.3 },
  { left: "34%", size: 4, duration: 18, delay: -7, opacity: 0.28 },
  { left: "42%", size: 2.5, duration: 27, delay: -11, opacity: 0.32 },
  { left: "49%", size: 4, duration: 20, delay: -3, opacity: 0.2 },
  { left: "57%", size: 3, duration: 23, delay: -16, opacity: 0.35 },
  { left: "64%", size: 5, duration: 25, delay: -8, opacity: 0.22 },
  { left: "71%", size: 3, duration: 19, delay: -12, opacity: 0.3 },
  { left: "78%", size: 4, duration: 22, delay: -4, opacity: 0.28 },
  { left: "84%", size: 2.5, duration: 28, delay: -17, opacity: 0.36 },
  { left: "90%", size: 4, duration: 20, delay: -6, opacity: 0.24 },
  { left: "95%", size: 3, duration: 24, delay: -13, opacity: 0.3 },
] as const;

export function SeasonalSnowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[5]"
    >
      {MOTES.map((m, idx) => (
        <span
          key={idx}
          className="snow-mote"
          style={{
            left: m.left,
            width: `${m.size}px`,
            height: `${m.size}px`,
            opacity: m.opacity,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
