import React, { useId } from 'react';
import { Card, CardValue, Suit } from '../engine/types';
import { isHayya } from '../engine/chkoba';

interface PlayingCardProps {
  card?: Card;
  faceDown?: boolean;
  selected?: boolean;
  highlighted?: boolean;
  capturable?: boolean;
  disabled?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}

export function SuitIcon({ suit, size = 24 }: { suit: Suit; size?: number }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <SuitDefs uid={uid} />
      <SuitGlyph suit={suit} uid={uid} cx={32} cy={32} scale={1} />
    </svg>
  );
}

function SuitDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <radialGradient id={`coin-${uid}`} cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#fff4b8" />
        <stop offset="50%" stopColor="#e5a928" />
        <stop offset="100%" stopColor="#9a610a" />
      </radialGradient>
      <linearGradient id={`cup-${uid}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f8cf65" />
        <stop offset="48%" stopColor="#cb3026" />
        <stop offset="100%" stopColor="#77140e" />
      </linearGradient>
      <linearGradient id={`blade-${uid}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f1f8fc" />
        <stop offset="55%" stopColor="#83a8c4" />
        <stop offset="100%" stopColor="#234866" />
      </linearGradient>
      <linearGradient id={`club-${uid}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#b97b38" />
        <stop offset="50%" stopColor="#734117" />
        <stop offset="100%" stopColor="#422108" />
      </linearGradient>
    </defs>
  );
}

function SuitGlyph({
  suit,
  uid,
  cx,
  cy,
  scale = 1,
  rotation = 0,
}: {
  suit: Suit;
  uid: string;
  cx: number;
  cy: number;
  scale?: number;
  rotation?: number;
}) {
  const transform = `translate(${cx} ${cy}) rotate(${rotation}) scale(${scale}) translate(-32 -32)`;
  switch (suit) {
    case 'dinari':
      return (
        <g transform={transform}>
          <circle cx="32" cy="32" r="24" fill={`url(#coin-${uid})`} stroke="#704404" strokeWidth="2.8" />
          <circle cx="32" cy="32" r="18" fill="none" stroke="#fff3be" strokeWidth="1.4" strokeDasharray="3 2" />
          <polygon
            points="32,14 36.5,24.5 48,24.5 39,31.5 42.5,43 32,36 21.5,43 25,31.5 16,24.5 27.5,24.5"
            fill="#a3221a"
            stroke="#6e130d"
            strokeWidth="1.1"
          />
          <circle cx="32" cy="31" r="3.6" fill="#ffe98e" />
        </g>
      );
    case 'kopa':
      return (
        <g transform={transform}>
          <path
            d="M16 14 H48 L44 30 C42 38 37 42 32 42 C27 42 22 38 20 30 Z"
            fill={`url(#cup-${uid})`}
            stroke="#59110c"
            strokeWidth="2.4"
          />
          <ellipse cx="32" cy="14" rx="16" ry="4" fill="#f7d577" stroke="#6b4308" strokeWidth="2" />
          <rect x="29" y="41" width="6" height="10" rx="2" fill="#d99f33" stroke="#6b4308" strokeWidth="1.5" />
          <path d="M20 53 H44 L41 49 H23 Z" fill="#eab84b" stroke="#6b4308" strokeWidth="1.8" />
          <circle cx="32" cy="27" r="4.2" fill="#fff2c2" opacity="0.88" />
        </g>
      );
    case 'spada':
      return (
        <g transform={transform}>
          <path
            d="M32 6 L38.5 19 L35.5 44 H28.5 L25.5 19 Z"
            fill={`url(#blade-${uid})`}
            stroke="#163247"
            strokeWidth="2.2"
          />
          <line x1="32" y1="11" x2="32" y2="41" stroke="#ffffff" strokeWidth="1.4" opacity="0.75" />
          <path d="M18 42 Q32 47 46 42 L46 46 Q32 50 18 46 Z" fill="#dca434" stroke="#694208" strokeWidth="1.6" />
          <rect x="29" y="46" width="6" height="9" rx="2" fill="#82281e" stroke="#42120d" strokeWidth="1.5" />
          <circle cx="32" cy="57" r="3.4" fill="#eab94f" stroke="#694208" strokeWidth="1.5" />
        </g>
      );
    case 'bastoni':
      return (
        <g transform={transform}>
          <path
            d="M27.5 10 C25 18 28 38 29 55 H35 C36 38 39 18 36.5 10 C35 7 29 7 27.5 10 Z"
            fill={`url(#club-${uid})`}
            stroke="#2f1705"
            strokeWidth="2.1"
          />
          <path d="M26 23 C19 19 16 14 20 11 C24 12 27 17 28 22 Z" fill="#2d7d47" stroke="#174525" strokeWidth="1.4" />
          <path d="M38 31 C45 27 48 22 44 19 C40 20 37 25 36 30 Z" fill="#3a9456" stroke="#174525" strokeWidth="1.4" />
          <circle cx="32" cy="14" r="2.2" fill="#dfa94e" />
          <circle cx="32" cy="38" r="2.2" fill="#dfa94e" />
        </g>
      );
  }
}

const PIP_COORDS: Record<number, Array<[number, number, number?]>> = {
  2: [
    [50, 42, 0],
    [50, 102, 180],
  ],
  3: [
    [50, 34, 0],
    [50, 72, 0],
    [50, 110, 180],
  ],
  4: [
    [33, 40, 0],
    [67, 40, 0],
    [33, 104, 180],
    [67, 104, 180],
  ],
  5: [
    [32, 38, 0],
    [68, 38, 0],
    [50, 72, 0],
    [32, 106, 180],
    [68, 106, 180],
  ],
  6: [
    [33, 35, 0],
    [67, 35, 0],
    [33, 72, 0],
    [67, 72, 0],
    [33, 109, 180],
    [67, 109, 180],
  ],
  7: [
    [32, 34, 0],
    [68, 34, 0],
    [32, 72, 0],
    [50, 72, 0],
    [68, 72, 0],
    [32, 110, 180],
    [68, 110, 180],
  ],
};

function renderCurvedSword({
  key,
  x,
  y,
  rot,
  uid,
  scale = 1,
}: {
  key: string;
  x: number;
  y: number;
  rot: number;
  uid: string;
  scale?: number;
}) {
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d="M 0 -36 Q 8 -14 3 16 L -3 16 Q 1 -14 -4 -30 Z"
        fill={`url(#blade-${uid})`}
        stroke="#153147"
        strokeWidth="1.6"
      />
      <rect x="-8" y="15" width="16" height="3.5" rx="1.5" fill="#d9a133" stroke="#664007" strokeWidth="1.1" />
      <rect x="-2.2" y="18.5" width="4.4" height="7" rx="1.2" fill="#81261c" stroke="#42120d" strokeWidth="1" />
      <circle cx="0" cy="27" r="2.2" fill="#e6b74c" stroke="#664007" strokeWidth="1" />
    </g>
  );
}

function renderBaton({
  key,
  x,
  y,
  rot,
  uid,
  scale = 1,
}: {
  key: string;
  x: number;
  y: number;
  rot: number;
  uid: string;
  scale?: number;
}) {
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d="M -3.5 -32 C -5 -16 -3 14 -2.5 30 L 2.5 30 C 3 14 5 -16 3.5 -32 C 2 -35 -2 -35 -3.5 -32 Z"
        fill={`url(#club-${uid})`}
        stroke="#2f1705"
        strokeWidth="1.5"
      />
      <path d="M -3 -12 C -10 -16 -12 -21 -8 -23 C -5 -22 -3 -17 -2 -13 Z" fill="#2d7d47" stroke="#164223" strokeWidth="1" />
      <path d="M 3 4 C 10 0 12 -5 8 -7 C 5 -6 3 -1 2 3 Z" fill="#3a9456" stroke="#164223" strokeWidth="1" />
      <circle cx="0" cy="-24" r="1.6" fill="#e0ab52" />
      <circle cx="0" cy="18" r="1.6" fill="#e0ab52" />
    </g>
  );
}

function AceArtwork({ suit, uid }: { suit: Suit; uid: string }) {
  if (suit === 'dinari') {
    return (
      <g>
        {/* Tunisian Sunburst Rosette around Ace of Dinari */}
        {Array.from({ length: 12 }, (_, idx) => (
          <polygon
            key={idx}
            points="50,24 53,36 47,36"
            fill="#d99a26"
            opacity="0.7"
            transform={`rotate(${idx * 30} 50 72)`}
          />
        ))}
        <circle cx="50" cy="72" r="31" fill="none" stroke="#9b630c" strokeWidth="1.6" strokeDasharray="4 2" />
        <SuitGlyph suit="dinari" uid={uid} cx={50} cy={72} scale={1.15} />
      </g>
    );
  }
  if (suit === 'kopa') {
    return (
      <g>
        <path d="M24 55 C16 62 18 82 28 84" fill="none" stroke="#c8912a" strokeWidth="2.5" />
        <path d="M76 55 C84 62 82 82 72 84" fill="none" stroke="#c8912a" strokeWidth="2.5" />
        <circle cx="50" cy="72" r="32" fill="none" stroke="#c73228" strokeWidth="1.2" opacity="0.35" />
        <SuitGlyph suit="kopa" uid={uid} cx={50} cy={72} scale={1.22} />
      </g>
    );
  }
  if (suit === 'spada') {
    return (
      <g>
        <path d="M35 98 C24 84 26 55 37 42" fill="none" stroke="#2d7b48" strokeWidth="2" />
        <path d="M65 98 C76 84 74 55 63 42" fill="none" stroke="#2d7b48" strokeWidth="2" />
        <SuitGlyph suit="spada" uid={uid} cx={50} cy={72} scale={1.32} />
      </g>
    );
  }
  return (
    <g>
      <circle cx="50" cy="72" r="29" fill="none" stroke="#2d7b48" strokeWidth="1.5" strokeDasharray="3 3" />
      <SuitGlyph suit="bastoni" uid={uid} cx={50} cy={72} scale={1.3} />
    </g>
  );
}

function FigureArtwork({ suit, value, uid }: { suit: Suit; value: 8 | 9 | 10; uid: string }) {
  const tunicColor =
    suit === 'dinari'
      ? '#c97b14'
      : suit === 'kopa'
      ? '#b32820'
      : suit === 'spada'
      ? '#1d5278'
      : '#24683b';

  const robeAccent = suit === 'kopa' ? '#e8b648' : '#d63e30';

  return (
    <g>
      {/* Arch frame behind traditional Tunisian court figure */}
      <path
        d="M22 122 V52 C22 33 78 33 78 52 V122 Z"
        fill="#f7eed5"
        stroke="#b5862e"
        strokeWidth="1.4"
      />

      {value === 8 && (
        /* 8 = Fante / Valet (Court Soldier/Page) */
        <g>
          {/* Plumed cap */}
          <path d="M40 44 Q50 34 60 44 Z" fill={robeAccent} stroke="#23180c" strokeWidth="1.4" />
          <path d="M58 38 Q68 32 65 44" fill="none" stroke="#d89b28" strokeWidth="2.4" />
          {/* Head */}
          <circle cx="50" cy="52" r="8" fill="#f3c59c" stroke="#3b2613" strokeWidth="1.4" />
          <circle cx="47.5" cy="51.5" r="1.1" fill="#2b1b0e" />
          <circle cx="52.5" cy="51.5" r="1.1" fill="#2b1b0e" />
          {/* Tunic & cape */}
          <path d="M35 63 L65 63 L69 98 L31 98 Z" fill={tunicColor} stroke="#281a0d" strokeWidth="1.5" />
          <path d="M45 63 L55 63 L53 98 L47 98 Z" fill="#f3cb63" />
          {/* Boots / legs */}
          <rect x="38" y="98" width="9" height="19" rx="3" fill="#2c3e50" stroke="#18222c" strokeWidth="1.2" />
          <rect x="53" y="98" width="9" height="19" rx="3" fill="#2c3e50" stroke="#18222c" strokeWidth="1.2" />
          {/* Suit emblem held in hand */}
          <SuitGlyph suit={suit} uid={uid} cx={68} cy={76} scale={0.44} />
        </g>
      )}

      {value === 9 && (
        /* 9 = Cavallo / Knight on Horseback (Classic Tunisian/Italian 9) */
        <g>
          {/* Horse silhouette */}
          <path
            d="M27 108 L31 90 Q36 80 54 81 L65 65 L72 68 L67 83 Q72 91 70 112 L64 112 L63 97 L40 97 L34 112 Z"
            fill="#f7f4eb"
            stroke="#3a2818"
            strokeWidth="1.6"
          />
          {/* Gold saddle blanket */}
          <path d="M41 80 H58 L56 93 H43 Z" fill={robeAccent} stroke="#d49b31" strokeWidth="1.4" />
          {/* Rider */}
          <circle cx="49" cy="50" r="7" fill="#f3c59c" stroke="#3b2613" strokeWidth="1.3" />
          <path d="M40 46 Q49 36 58 46 Z" fill="#d9a134" stroke="#5c3906" strokeWidth="1.3" />
          <path d="M39 59 L59 59 L57 82 L41 82 Z" fill={tunicColor} stroke="#281a0d" strokeWidth="1.4" />
          {/* Held suit emblem */}
          <SuitGlyph suit={suit} uid={uid} cx={30} cy={68} scale={0.45} />
        </g>
      )}

      {value === 10 && (
        /* 10 = Re / Shayeb (Crowned King) */
        <g>
          {/* Golden Crown */}
          <polygon
            points="39,43 41,33 46,38 50,31 54,38 59,33 61,43"
            fill="#f6cf58"
            stroke="#704708"
            strokeWidth="1.4"
          />
          {/* Head & Kingly Beard */}
          <circle cx="50" cy="51" r="8" fill="#f3c59c" stroke="#3b2613" strokeWidth="1.4" />
          <path d="M43 54 Q50 64 57 54 L54 61 L46 61 Z" fill="#e8e2d5" stroke="#5e5344" strokeWidth="1" />
          <circle cx="47.5" cy="50" r="1.1" fill="#2b1b0e" />
          <circle cx="52.5" cy="50" r="1.1" fill="#2b1b0e" />
          {/* Royal Mantle */}
          <path d="M31 62 L69 62 L73 116 L27 116 Z" fill={tunicColor} stroke="#281a0d" strokeWidth="1.6" />
          <path d="M44 62 L56 62 L59 116 L41 116 Z" fill={robeAccent} stroke="#d49b31" strokeWidth="1.2" />
          <rect x="33" y="88" width="34" height="5" fill="#f3c959" stroke="#6c4508" strokeWidth="1" />
          {/* Scepter + Suit emblem */}
          <line x1="29" y1="68" x2="29" y2="112" stroke="#d9a133" strokeWidth="2.4" />
          <SuitGlyph suit={suit} uid={uid} cx={68} cy={76} scale={0.46} />
        </g>
      )}
    </g>
  );
}

function CardArtwork({ card, uid }: { card: Card; uid: string }) {
  const { suit, value } = card;
  const hayya = isHayya(card);

  if (value === 1) {
    return <AceArtwork suit={suit} uid={uid} />;
  }

  if (value >= 8) {
    return <FigureArtwork suit={suit} value={value as 8 | 9 | 10} uid={uid} />;
  }

  // Interlaced Spada (Swords) 2..7
  if (suit === 'spada') {
    if (value === 2) {
      return (
        <g>
          {renderCurvedSword({ key: 's1', x: 50, y: 72, rot: -26, uid, scale: 1.05 })}
          {renderCurvedSword({ key: 's2', x: 50, y: 72, rot: 26, uid, scale: 1.05 })}
        </g>
      );
    }
    if (value === 3) {
      return (
        <g>
          {renderCurvedSword({ key: 's1', x: 50, y: 72, rot: -32, uid, scale: 1 })}
          {renderCurvedSword({ key: 's2', x: 50, y: 72, rot: 32, uid, scale: 1 })}
          <SuitGlyph suit="spada" uid={uid} cx={50} cy={72} scale={0.78} />
        </g>
      );
    }
    if (value === 4) {
      return (
        <g>
          {renderCurvedSword({ key: 's1', x: 35, y: 48, rot: 22, uid, scale: 0.72 })}
          {renderCurvedSword({ key: 's2', x: 65, y: 48, rot: -22, uid, scale: 0.72 })}
          {renderCurvedSword({ key: 's3', x: 35, y: 96, rot: 158, uid, scale: 0.72 })}
          {renderCurvedSword({ key: 's4', x: 65, y: 96, rot: -158, uid, scale: 0.72 })}
        </g>
      );
    }
    if (value === 5) {
      return (
        <g>
          {renderCurvedSword({ key: 's1', x: 34, y: 46, rot: 22, uid, scale: 0.68 })}
          {renderCurvedSword({ key: 's2', x: 66, y: 46, rot: -22, uid, scale: 0.68 })}
          <SuitGlyph suit="spada" uid={uid} cx={50} cy={72} scale={0.55} />
          {renderCurvedSword({ key: 's3', x: 34, y: 98, rot: 158, uid, scale: 0.68 })}
          {renderCurvedSword({ key: 's4', x: 66, y: 98, rot: -158, uid, scale: 0.68 })}
        </g>
      );
    }
    // 6 or 7 Spada
    return (
      <g>
        {renderCurvedSword({ key: 's1', x: 30, y: 44, rot: 14, uid, scale: 0.62 })}
        {renderCurvedSword({ key: 's2', x: 50, y: 44, rot: 0, uid, scale: 0.62 })}
        {renderCurvedSword({ key: 's3', x: 70, y: 44, rot: -14, uid, scale: 0.62 })}
        {value === 7 && <SuitGlyph suit="spada" uid={uid} cx={50} cy={72} scale={0.48} />}
        {renderCurvedSword({ key: 's4', x: 30, y: 100, rot: 166, uid, scale: 0.62 })}
        {renderCurvedSword({ key: 's5', x: 50, y: 100, rot: 180, uid, scale: 0.62 })}
        {renderCurvedSword({ key: 's6', x: 70, y: 100, rot: -166, uid, scale: 0.62 })}
      </g>
    );
  }

  // Interlaced Bastoni (Clubs) 2..7
  if (suit === 'bastoni') {
    if (value === 2) {
      return (
        <g>
          {renderBaton({ key: 'b1', x: 50, y: 72, rot: -28, uid, scale: 1.05 })}
          {renderBaton({ key: 'b2', x: 50, y: 72, rot: 28, uid, scale: 1.05 })}
        </g>
      );
    }
    if (value === 3) {
      return (
        <g>
          {renderBaton({ key: 'b1', x: 50, y: 72, rot: -32, uid, scale: 0.96 })}
          {renderBaton({ key: 'b2', x: 50, y: 72, rot: 32, uid, scale: 0.96 })}
          {renderBaton({ key: 'b3', x: 50, y: 72, rot: 0, uid, scale: 0.98 })}
        </g>
      );
    }
    if (value === 4 || value === 5) {
      return (
        <g>
          {renderBaton({ key: 'b1', x: 35, y: 46, rot: -24, uid, scale: 0.68 })}
          {renderBaton({ key: 'b2', x: 35, y: 46, rot: 24, uid, scale: 0.68 })}
          {value === 5 && <SuitGlyph suit="bastoni" uid={uid} cx={50} cy={72} scale={0.5} />}
          {renderBaton({ key: 'b3', x: 65, y: 98, rot: -24, uid, scale: 0.68 })}
          {renderBaton({ key: 'b4', x: 65, y: 98, rot: 24, uid, scale: 0.68 })}
        </g>
      );
    }
    // 6 or 7 Bastoni
    return (
      <g>
        {renderBaton({ key: 'b1', x: 31, y: 44, rot: -15, uid, scale: 0.62 })}
        {renderBaton({ key: 'b2', x: 50, y: 44, rot: 0, uid, scale: 0.62 })}
        {renderBaton({ key: 'b3', x: 69, y: 44, rot: 15, uid, scale: 0.62 })}
        {value === 7 && <SuitGlyph suit="bastoni" uid={uid} cx={50} cy={72} scale={0.46} />}
        {renderBaton({ key: 'b4', x: 31, y: 100, rot: -15, uid, scale: 0.62 })}
        {renderBaton({ key: 'b5', x: 50, y: 100, rot: 0, uid, scale: 0.62 })}
        {renderBaton({ key: 'b6', x: 69, y: 100, rot: 15, uid, scale: 0.62 })}
      </g>
    );
  }

  // Dinari & Kopa exact pip grids 2..7
  const coords = PIP_COORDS[value] || [[50, 72, 0]];
  const pipScale = value <= 3 ? 0.56 : value <= 5 ? 0.45 : 0.39;

  return (
    <g>
      {hayya && (
        <circle
          cx="50"
          cy="72"
          r="20"
          fill="#ffd95a"
          opacity="0.32"
        />
      )}
      {coords.map(([x, y, rot = 0], idx) => (
        <SuitGlyph
          key={idx}
          suit={suit}
          uid={uid}
          cx={x}
          cy={y}
          scale={hayya && idx === 3 ? pipScale * 1.16 : pipScale}
          rotation={rot}
        />
      ))}
    </g>
  );
}

function getSuitColor(suit: Suit): string {
  switch (suit) {
    case 'dinari':
      return '#a96200';
    case 'kopa':
      return '#a81f18';
    case 'spada':
      return '#17486c';
    case 'bastoni':
      return '#1f5e35';
  }
}

function getRankCornerLabel(value: CardValue): string {
  return String(value);
}

function getFigureSubLabel(value: CardValue): string | null {
  if (value === 8) return 'J';
  if (value === 9) return 'C';
  if (value === 10) return 'R';
  return null;
}

export const PlayingCard: React.FC<PlayingCardProps> = ({
  card,
  faceDown = false,
  selected = false,
  highlighted = false,
  capturable = false,
  disabled = false,
  size = 'md',
  onClick,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  const classes = [
    'chkoba-card',
    `chkoba-card--${size}`,
    faceDown ? 'chkoba-card--back' : 'chkoba-card--face',
    selected ? 'is-selected' : '',
    highlighted ? 'is-highlighted' : '',
    capturable ? 'is-capturable' : '',
    disabled ? 'is-disabled' : '',
    card && isHayya(card) ? 'is-hayya' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (faceDown || !card) {
    return (
      <div className={classes} aria-label="Hidden card">
        <div className="chkoba-card-back-pattern">
          {/* Classic Tunisian Café Crimson & Gold Tartan-Zellige Back */}
          <svg viewBox="0 0 80 116" className="chkoba-back-svg" aria-hidden="true">
            <rect x="0" y="0" width="80" height="116" fill="#fcf8ee" />
            <rect x="4" y="4" width="72" height="108" rx="5" fill="#7c151b" stroke="#c89432" strokeWidth="2" />
            <rect x="8" y="8" width="64" height="100" rx="3" fill="none" stroke="#f2cf78" strokeWidth="1" opacity="0.85" />
            <pattern id={`backpat-${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M8 0 L16 8 L8 16 L0 8 Z" fill="none" stroke="#e4b34e" strokeWidth="0.8" opacity="0.45" />
              <circle cx="8" cy="8" r="1.3" fill="#f7da88" opacity="0.55" />
            </pattern>
            <rect x="10" y="10" width="60" height="96" fill={`url(#backpat-${uid})`} />
            <g transform="translate(40 58)">
              <polygon points="0,-20 5.5,-5.5 20,0 5.5,5.5 0,20 -5.5,5.5 -20,0 -5.5,-5.5" fill="#f5d376" />
              <polygon
                points="0,-13 9,-9 13,0 9,9 0,13 -9,9 -13,0 -9,-9"
                fill="#7c151b"
                stroke="#f5d376"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="0" r="4" fill="#f5d376" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  const color = getSuitColor(card.suit);
  const rankText = getRankCornerLabel(card.value);
  const figureTag = getFigureSubLabel(card.value);
  const hayya = isHayya(card);

  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={classes}
      onClick={disabled ? undefined : onClick}
      disabled={onClick ? disabled : undefined}
      style={{ color }}
      aria-label={`${card.value} of ${card.suit}`}
    >
      <svg viewBox="0 0 100 144" className="chkoba-face-svg" aria-hidden="true">
        <SuitDefs uid={uid} />
        {/* Ivory card stock & classic Tunisian double inner frame */}
        <rect x="0" y="0" width="100" height="144" rx="9" fill="#fdfaf0" />
        <rect
          x="5.5"
          y="5.5"
          width="89"
          height="133"
          rx="5"
          fill="none"
          stroke="#1e2d3b"
          strokeWidth="1.15"
          opacity="0.72"
        />
        <rect
          x="8"
          y="8"
          width="84"
          height="128"
          rx="3.5"
          fill="none"
          stroke={hayya ? '#d49419' : color}
          strokeWidth="0.75"
          opacity="0.48"
        />

        {/* Top-Left Index */}
        <text
          x="15.5"
          y="23"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="800"
          fontSize="13.5"
          fill={color}
        >
          {rankText}
        </text>
        {figureTag && (
          <text
            x="15.5"
            y="32"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="7.5"
            fill={color}
            opacity="0.85"
          >
            {figureTag}
          </text>
        )}

        {/* Bottom-Right Index (inverted) */}
        <g transform="rotate(180 50 72)">
          <text
            x="15.5"
            y="23"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="800"
            fontSize="13.5"
            fill={color}
          >
            {rankText}
          </text>
          {figureTag && (
            <text
              x="15.5"
              y="32"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontSize="7.5"
              fill={color}
              opacity="0.85"
            >
              {figureTag}
            </text>
          )}
        </g>

        {/* Authentic Tunisian Pip / Figure Artwork */}
        <CardArtwork card={card} uid={uid} />

        {/* El Hayya Ribbon */}
        {hayya && (
          <g>
            <rect x="27" y="119" width="46" height="12" rx="4" fill="#c78b12" />
            <text
              x="50"
              y="128"
              textAnchor="middle"
              fontFamily="sans-serif"
              fontWeight="800"
              fontSize="7.2"
              fill="#fffbeb"
              letterSpacing="0.5"
            >
              ★ HAYYA
            </text>
          </g>
        )}
      </svg>
    </Tag>
  );
};
