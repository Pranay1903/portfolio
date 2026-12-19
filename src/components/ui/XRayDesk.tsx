import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ScanLine } from 'lucide-react';

export function XRayDesk() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);
  const isHoveredRef = useRef(false);

  const [isHovered, setIsHovered] = useState(false);
  const [xrayFull, setXrayFull] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const flushCoords = () => {
    rafRef.current = null;
    const el = containerRef.current;
    const coords = pendingCoordsRef.current;
    if (!el || !coords) return;
    el.style.setProperty('--x', `${coords.x}px`);
    el.style.setProperty('--y', `${coords.y}px`);
  };

  const scheduleLensCoords = (clientX: number, clientY: number, refreshRect = false) => {
    const el = containerRef.current;
    if (!el) return;
    if (refreshRect || !rectRef.current) {
      rectRef.current = el.getBoundingClientRect();
    }
    const rect = rectRef.current;
    pendingCoordsRef.current = {
      x: Math.round(clientX - rect.left),
      y: Math.round(clientY - rect.top),
    };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushCoords);
    }
  };

  const setHoveredState = (next: boolean) => {
    if (isHoveredRef.current !== next) {
      isHoveredRef.current = next;
      setIsHovered(next);
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    scheduleLensCoords(e.clientX, e.clientY, true);
    setHoveredState(true);
  };

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    scheduleLensCoords(e.clientX, e.clientY, true);
    setHoveredState(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    scheduleLensCoords(e.clientX, e.clientY);
    setHoveredState(true);
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    setHoveredState(false);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      rectRef.current = null;
      setHoveredState(false);
    }
  };

  const xrayState = xrayFull ? 'full' : isHovered ? 'lens' : 'off';

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full touch-none overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#121212]"
      >
        {/* Base Layer: Clean Editorial Developer Desk */}
        <svg
          viewBox="0 0 520 390"
          className="h-full w-full select-none"
          role="img"
          aria-label="Minimalist developer desk illustration with monitor, keyboard, notebook, and mug"
        >
          {/* Desk surface line */}
          <line
            x1="28"
            y1="336"
            x2="492"
            y2="336"
            className="stroke-[#E5E5E5] dark:stroke-[#262626]"
            strokeWidth="2"
          />

          {/* Monitor Stand */}
          <rect
            x="236"
            y="214"
            width="48"
            height="36"
            className="fill-[#F9F9F8] stroke-[#111111] dark:fill-[#0A0A0A] dark:stroke-[#FAFAFA]"
            strokeWidth="1.75"
          />
          <rect
            x="196"
            y="250"
            width="128"
            height="8"
            rx="2"
            className="fill-[#111111] dark:fill-[#FAFAFA]"
          />

          {/* Monitor Chassis & Screen */}
          <rect
            x="104"
            y="42"
            width="312"
            height="176"
            rx="6"
            className="fill-[#FFFFFF] stroke-[#111111] dark:fill-[#121212] dark:stroke-[#FAFAFA]"
            strokeWidth="2"
          />
          <rect
            x="116"
            y="54"
            width="288"
            height="146"
            rx="3"
            className="fill-[#F9F9F8] stroke-[#E5E5E5] dark:fill-[#0A0A0A] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />

          {/* Clean Editorial UI inside Monitor */}
          <rect
            x="132"
            y="70"
            width="92"
            height="12"
            className="fill-[#111111] dark:fill-[#FAFAFA]"
          />
          <line
            x1="132"
            y1="96"
            x2="384"
            y2="96"
            className="stroke-[#E5E5E5] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <rect
            x="132"
            y="112"
            width="114"
            height="68"
            className="fill-[#FFFFFF] stroke-[#E5E5E5] dark:fill-[#121212] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <rect
            x="258"
            y="112"
            width="126"
            height="68"
            className="fill-[#FFFFFF] stroke-[#E5E5E5] dark:fill-[#121212] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <line
            x1="146"
            y1="134"
            x2="226"
            y2="134"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="2"
          />
          <line
            x1="146"
            y1="150"
            x2="208"
            y2="150"
            className="stroke-[#525252] dark:stroke-[#A3A3A3]"
            strokeWidth="1.5"
          />
          <line
            x1="272"
            y1="134"
            x2="362"
            y2="134"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="2"
          />
          <line
            x1="272"
            y1="150"
            x2="344"
            y2="150"
            className="stroke-[#525252] dark:stroke-[#A3A3A3]"
            strokeWidth="1.5"
          />

          {/* Notebook (left) */}
          <rect
            x="38"
            y="240"
            width="116"
            height="86"
            rx="4"
            className="fill-[#F9F9F8] stroke-[#111111] dark:fill-[#0A0A0A] dark:stroke-[#FAFAFA]"
            strokeWidth="1.75"
          />
          <line
            x1="96"
            y1="240"
            x2="96"
            y2="326"
            className="stroke-[#E5E5E5] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <line
            x1="50"
            y1="262"
            x2="84"
            y2="262"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="1.75"
          />
          <line
            x1="50"
            y1="278"
            x2="80"
            y2="278"
            className="stroke-[#525252] dark:stroke-[#A3A3A3]"
            strokeWidth="1.5"
          />
          <line
            x1="108"
            y1="262"
            x2="142"
            y2="262"
            className="stroke-[#525252] dark:stroke-[#A3A3A3]"
            strokeWidth="1.5"
          />
          <line
            x1="108"
            y1="278"
            x2="136"
            y2="278"
            className="stroke-[#525252] dark:stroke-[#A3A3A3]"
            strokeWidth="1.5"
          />

          {/* Mechanical Keyboard (center) */}
          <rect
            x="176"
            y="276"
            width="168"
            height="50"
            rx="4"
            className="fill-[#FFFFFF] stroke-[#111111] dark:fill-[#121212] dark:stroke-[#FAFAFA]"
            strokeWidth="1.75"
          />
          {Array.from({ length: 3 }).map((_, r) =>
            Array.from({ length: 9 }).map((__, c) => (
              <rect
                key={`k-${r}-${c}`}
                x={186 + c * 16.5}
                y={285 + r * 11}
                width="12"
                height="7"
                rx="1"
                className="fill-[#F9F9F8] stroke-[#E5E5E5] dark:fill-[#0A0A0A] dark:stroke-[#262626]"
                strokeWidth="1"
              />
            )),
          )}
          <rect
            x="224"
            y="307"
            width="72"
            height="7"
            rx="1"
            className="fill-[#111111] dark:fill-[#FAFAFA]"
          />

          {/* Ceramic Mug (right) */}
          <path
            d="M 454 274 H 470 A 10 10 0 0 1 470 306 H 454"
            fill="none"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="2"
          />
          <rect
            x="404"
            y="262"
            width="50"
            height="64"
            rx="4"
            className="fill-[#F9F9F8] stroke-[#111111] dark:fill-[#0A0A0A] dark:stroke-[#FAFAFA]"
            strokeWidth="1.75"
          />
          <line
            x1="404"
            y1="278"
            x2="454"
            y2="278"
            className="stroke-[#E5E5E5] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
        </svg>

        {/* X-Ray Blueprint Layer (Revealed by cursor clip-path or toggle) */}
        <div
          aria-hidden="true"
          data-xray-state={xrayState}
          className="xray-mask pointer-events-none absolute inset-0 bg-[#111111] dark:bg-[#0A0A0A]"
        >
          <svg viewBox="0 0 520 390" className="h-full w-full select-none">
            <defs>
              <pattern id="xray-blueprint-grid" width="26" height="26" patternUnits="userSpaceOnUse">
                <path
                  d="M 26 0 L 0 0 0 26"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.1"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>

            <rect width="520" height="390" fill="#111111" />
            <rect width="520" height="390" fill="url(#xray-blueprint-grid)" />

            {/* Coordinate axes & box-model dimension guides */}
            <line x1="28" y1="24" x2="492" y2="24" stroke="#A3A3A3" strokeWidth="0.75" strokeDasharray="3 3" />
            <text x="30" y="18" fill="#A3A3A3" fontFamily="monospace" fontSize="9">
              W: 520PX · PAD: 16PX · GAP: 24PX
            </text>
            <text x="418" y="18" fill="#FAFAFA" fontFamily="monospace" fontSize="9">
              X-RAY: ACTIVE
            </text>

            <line x1="28" y1="336" x2="492" y2="336" stroke="#FAFAFA" strokeWidth="1" strokeDasharray="4 4" />

            {/* Monitor Wireframe + Angular / ASP.NET Code */}
            <rect x="104" y="42" width="312" height="176" rx="6" fill="none" stroke="#FAFAFA" strokeWidth="1.5" strokeDasharray="5 3" />
            <rect x="116" y="54" width="288" height="146" rx="3" fill="#0A0A0A" stroke="#737373" strokeWidth="1" />
            <rect x="236" y="214" width="48" height="36" fill="none" stroke="#A3A3A3" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="196" y="250" width="128" height="8" fill="none" stroke="#FAFAFA" strokeWidth="1" />

            <text x="128" y="76" fill="#A3A3A3" fontFamily="monospace" fontSize="8.5">
              // angular.component.ts
            </text>
            <text x="128" y="92" fill="#FAFAFA" fontFamily="monospace" fontSize="9">
              @Component({'{'} selector: &apos;app-portal&apos; {'}'})
            </text>
            <text x="128" y="108" fill="#D4D4D4" fontFamily="monospace" fontSize="9">
              bookings = signal&lt;Seat[]&gt;([]);
            </text>
            <line x1="128" y1="122" x2="390" y2="122" stroke="#262626" strokeWidth="1" />
            <text x="128" y="140" fill="#A3A3A3" fontFamily="monospace" fontSize="8.5">
              // BookingsController.cs
            </text>
            <text x="128" y="156" fill="#FAFAFA" fontFamily="monospace" fontSize="9">
              [HttpGet(&quot;api/shows/{'{'}id{'}'}&quot;)]
            </text>
            <text x="128" y="172" fill="#D4D4D4" fontFamily="monospace" fontSize="9">
              return Ok(await _db.SaveAsync());
            </text>
            <text x="128" y="190" fill="#737373" fontFamily="monospace" fontSize="8">
              VIEWPORT: 288x146 · CLICK TO OPEN #PROJECTS
            </text>

            {/* Notebook Wireframe */}
            <rect x="38" y="240" width="116" height="86" rx="4" fill="none" stroke="#FAFAFA" strokeWidth="1.25" strokeDasharray="4 3" />
            <line x1="96" y1="240" x2="96" y2="326" stroke="#737373" strokeWidth="1" />
            <text x="46" y="264" fill="#FAFAFA" fontFamily="monospace" fontSize="8">
              LOG.2025
            </text>
            <text x="46" y="280" fill="#A3A3A3" fontFamily="monospace" fontSize="7.5">
              MCA · MSU
            </text>
            <text x="46" y="294" fill="#A3A3A3" fontFamily="monospace" fontSize="7.5">
              ANGULAR
            </text>
            <text x="46" y="308" fill="#A3A3A3" fontFamily="monospace" fontSize="7.5">
              .NET CORE
            </text>
            <text x="38" y="352" fill="#A3A3A3" fontFamily="monospace" fontSize="8">
              116x86 · #EXPERIENCE
            </text>

            {/* Keyboard Wireframe Matrix */}
            <rect x="176" y="276" width="168" height="50" rx="4" fill="none" stroke="#FAFAFA" strokeWidth="1.25" />
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 9 }).map((__, c) => (
                <rect
                  key={`xk-${r}-${c}`}
                  x={186 + c * 16.5}
                  y={285 + r * 11}
                  width="12"
                  height="7"
                  fill="none"
                  stroke="#737373"
                  strokeWidth="0.75"
                />
              )),
            )}
            <text x="218" y="352" fill="#A3A3A3" fontFamily="monospace" fontSize="8">
              SWITCH MATRIX · 27 KEYS
            </text>

            {/* Mug Wireframe */}
            <rect x="404" y="262" width="50" height="64" rx="4" fill="none" stroke="#FAFAFA" strokeWidth="1.25" strokeDasharray="3 2" />
            <path d="M 454 274 H 470 A 10 10 0 0 1 470 306 H 454" fill="none" stroke="#A3A3A3" strokeWidth="1" />
            <circle cx="429" cy="294" r="15" fill="none" stroke="#525252" strokeWidth="1" />
            <text
              x="429"
              y="294"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#FAFAFA"
              fontFamily="monospace"
              fontSize="7"
            >
              PING
            </text>
            <text x="429" y="352" textAnchor="middle" fill="#A3A3A3" fontFamily="monospace" fontSize="8">
              #CONTACT · PING ME
            </text>
          </svg>
        </div>

        {/* Clickable Hotspots */}
        <a
          href="#projects"
          aria-label="Monitor hotspot: jump to Selected Projects"
          title="Jump to Selected Projects"
          className="group absolute top-[10.5%] left-[19.8%] z-20 h-[46%] w-[60.4%] rounded-md border border-transparent transition-colors duration-150 hover:border-[#111111]/40 dark:hover:border-[#FAFAFA]/40"
        >
          <span className="sr-only">Jump to Selected Projects</span>
        </a>

        <a
          href="#experience"
          aria-label="Notebook hotspot: jump to Experience and Education"
          title="Jump to Experience & Education"
          className="group absolute top-[61%] left-[7%] z-20 h-[23%] w-[23%] rounded-md border border-transparent transition-colors duration-150 hover:border-[#111111]/40 dark:hover:border-[#FAFAFA]/40"
        >
          <span className="sr-only">Jump to Experience and Education</span>
        </a>

        <a
          href="#contact"
          aria-label="Mug hotspot: jump to Contact"
          title="Let's talk over coffee — Jump to Contact"
          className="group absolute top-[67%] left-[77.5%] z-20 h-[17%] w-[15.5%] rounded-md border border-transparent transition-colors duration-150 hover:border-[#111111]/40 dark:hover:border-[#FAFAFA]/40"
        >
          <span className="sr-only">Jump to Contact</span>
        </a>
      </div>

      {/* Controls & Hotspot Legend below desk */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setXrayFull((prev) => !prev)}
          aria-pressed={xrayFull}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors duration-150 whitespace-nowrap shrink-0 ${
            xrayFull
              ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] dark:border-[#FFFFFF] dark:bg-[#FFFFFF] dark:text-[#0A0A0A]'
              : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]'
          }`}
        >
          <ScanLine className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Hold / Toggle X-Ray</span>
        </button>

        <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
          Monitor → Projects · Notebook → Experience · Mug → Contact
        </p>
      </div>
    </div>
  );
}
