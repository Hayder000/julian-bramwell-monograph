import type { DiagramId } from '@/data/types';
import { cn } from '@/lib/cn';

type ArchitecturalDiagramSvgProps = {
  diagramId: DiagramId;
  className?: string;
  title?: string;
};

export function ArchitecturalDiagramSvg({
  diagramId,
  className,
  title,
}: ArchitecturalDiagramSvgProps) {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn('w-full border border-rule bg-paper text-ink', className)}
    >
      {/* Registration perimeter ticks */}
      <path
        d="M12 0v8M408 0v8M12 252v8M408 252v8M0 130h8M412 130h8"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <text
        x="18"
        y="22"
        fill="currentColor"
        fillOpacity="0.65"
        fontSize="9"
        fontFamily="monospace"
      >
        SEC / 1:100
      </text>

      {diagramId === 'courtyard-axis' && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Stepped limestone retaining walls & cistern */}
          <path d="M28 196h72v-28h64v-44h92v44h64v28h72" />
          <path d="M164 124V72h92v52" />
          <rect x="176" y="196" width="68" height="22" strokeDasharray="3 3" strokeOpacity="0.65" />
          {/* Solstice light rays in Klein Cobalt */}
          <path
            d="M74 44L210 176M116 44L252 176"
            stroke="#1B3FD1"
            strokeWidth="1.15"
            strokeDasharray="4 3"
          />
          <circle cx="74" cy="44" r="4" stroke="#1B3FD1" />
          <path d="M164 124l46-18 46 18" strokeOpacity="0.45" />
          <text x="272" y="54" fill="#1B3FD1" stroke="none" fontSize="8.5" fontFamily="monospace">
            58° SOLSTICE AXIS
          </text>
        </g>
      )}

      {diagramId === 'clerkenwell-truss' && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* North-lit structural reading hall */}
          <path d="M36 204h348M56 204V86l76-30v30l76-30v30l76-30v30l80 30v88" />
          <path d="M56 86h308M56 142h308" strokeOpacity="0.4" />
          <path d="M132 86v118M208 86v118M284 86v118" strokeDasharray="2 3" strokeOpacity="0.65" />
          {/* Acoustic coffer & skylight section */}
          <path d="M94 64l38 22M170 64l38 22M246 64l38 22" stroke="#1B3FD1" strokeWidth="1.2" />
          <rect
            x="86"
            y="160"
            width="90"
            height="44"
            fill="#1B3FD1"
            fillOpacity="0.06"
            stroke="#1B3FD1"
          />
          <text x="94" y="186" fill="#1B3FD1" stroke="none" fontSize="8.5" fontFamily="monospace">
            FOLIO READING BAY
          </text>
        </g>
      )}

      {diagramId === 'venice-baffle' && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Arsenale brick bay & suspended larch timber acoustic baffles */}
          <path d="M40 206V54h340v152" />
          <path d="M40 206h340" strokeWidth="1.6" />
          <path
            d="M84 54v56M132 54v72M180 54v84M228 54v84M276 54v72M324 54v56"
            stroke="#1B3FD1"
            strokeWidth="1.5"
          />
          <path d="M84 110c48 44 192 44 240 0" strokeDasharray="4 3" strokeOpacity="0.65" />
          <rect x="140" y="176" width="140" height="30" />
          <text
            x="150"
            y="195"
            fill="currentColor"
            stroke="none"
            fontSize="8.5"
            fontFamily="monospace"
          >
            LARCH BAFFLE · 5.4M BAY
          </text>
        </g>
      )}

      {diagramId === 'cairo-threshold' && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Compressed stone threshold & thermal light shaft */}
          <path d="M36 206h118V66h112v140h118" />
          <path d="M154 114c18-28 94-28 112 0" />
          <path
            d="M188 44v162M232 44v162"
            stroke="#1B3FD1"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <path d="M114 206v-52h40M306 206v-52h-40" strokeOpacity="0.55" />
          <path d="M210 48v132" stroke="#1B3FD1" strokeWidth="1.4" />
          <path d="M204 172l6 8 6-8" stroke="#1B3FD1" />
          <text x="276" y="84" fill="#1B3FD1" stroke="none" fontSize="8.5" fontFamily="monospace">
            THERMAL STACK
          </text>
        </g>
      )}

      {diagramId === 'shobak-field' && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Topographic contours + stepped basalt field station */}
          <path d="M24 192c92-28 192 14 372-44" strokeOpacity="0.4" />
          <path d="M24 214c112-22 216 12 372-32" strokeOpacity="0.25" />
          <path d="M96 168h88v-42h96v26h64v24" strokeWidth="1.5" />
          <path d="M184 126V92h96v34" fill="#1B3FD1" fillOpacity="0.06" stroke="#1B3FD1" />
          <path d="M96 168v34M344 176v28" strokeDasharray="2 3" />
          <text x="192" y="113" fill="#1B3FD1" stroke="none" fontSize="8.5" fontFamily="monospace">
            BASALT CORE VAULT
          </text>
        </g>
      )}

      {diagramId === 'southbank-monolith' && (
        <g stroke="currentColor" strokeWidth="1.2">
          {/* Planimetric gallery partition flow inside concrete grid */}
          <rect x="44" y="54" width="332" height="156" />
          <path d="M154 54v96M266 114v96" strokeWidth="2.2" />
          <path d="M96 150h116M210 114h112" strokeWidth="2.2" />
          <path
            d="M66 184h64v-66h104v34h112"
            stroke="#1B3FD1"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <circle cx="66" cy="184" r="3" fill="#1B3FD1" stroke="none" />
          <circle cx="346" cy="152" r="3" fill="#1B3FD1" stroke="none" />
          <text x="276" y="74" fill="#1B3FD1" stroke="none" fontSize="8.5" fontFamily="monospace">
            CIRCULATION LOOP
          </text>
        </g>
      )}

      <text
        x="328"
        y="246"
        fill="currentColor"
        fillOpacity="0.55"
        fontSize="8.5"
        fontFamily="monospace"
      >
        ARCHIVAL PLATE
      </text>
    </svg>
  );
}
