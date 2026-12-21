// Soft lavender waves used behind page text (e.g. the Disclaimer page).
export default function Waves({ className = "" }) {
  return (
    <div className={`page-waves ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 170" preserveAspectRatio="none">
        <path
          d="M0 78 C120 5 190 18 300 91 S490 130 610 75 810 5 940 76 1130 140 1260 68 1380 32 1440 70 V170 H0Z"
          fill="#f3e3fb"
        />
        <path
          d="M0 112 C150 42 220 64 340 115 S540 155 680 104 860 48 1000 110 1200 145 1320 100 1400 82 1440 108 V170 H0Z"
          fill="#e8c7f7"
          opacity=".9"
        />
        <path
          d="M0 140 C150 82 250 92 370 135 S580 170 720 132 920 85 1060 135 1240 160 1360 130 1420 120 1440 133 V170 H0Z"
          fill="#dcb0f1"
          opacity=".8"
        />
      </svg>
    </div>
  );
}
