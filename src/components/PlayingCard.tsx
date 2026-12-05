import React, { useId } from 'react';
import { Card, Suit } from '../engine/types';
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
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <SuitShape suit={suit} cx={32} cy={32} scale={1.15} />
    </svg>
  );
}

function getSuitFill(suit: Suit): string {
  return suit === 'dinari' || suit === 'kopa' ? '#ee0000' : '#0b0b0b';
}

function SuitShape({
  suit,
  cx,
  cy,
  scale = 1,
  rotation = 0,
}: {
  suit: Suit;
  cx: number;
  cy: number;
  scale?: number;
  rotation?: number;
}) {
  const fill = getSuitFill(suit);
  const transform = `translate(${cx} ${cy}) rotate(${rotation}) scale(${scale}) translate(-32 -32)`;

  switch (suit) {
    case 'dinari':
      // Classic Tunisian concave-edged red diamond (Carreau / Dinari)
      return (
        <g transform={transform}>
          <path
            d="M32 7 Q38 24 55 32 Q38 40 32 57 Q26 40 9 32 Q26 24 32 7 Z"
            fill={fill}
          />
        </g>
      );
    case 'kopa':
      // Classic Tunisian red heart (Coeur / Kopa)
      return (
        <g transform={transform}>
          <path
            d="M32 55 C28 50 10 38 10 23 C10 14 17 9 24 9 C28.5 9 31 12 32 15 C33 12 35.5 9 40 9 C47 9 54 14 54 23 C54 38 36 50 32 55 Z"
            fill={fill}
          />
        </g>
      );
    case 'spada':
      // Classic Tunisian black spade (Pique / Spada)
      return (
        <g transform={transform}>
          <path
            d="M32 8 C24 20 11 28 11 38 C11 45 17 49 23 49 C26.5 49 29 47 30.5 44.5 C29.8 49.5 27.5 53 23 56 H41 C36.5 53 34.2 49.5 33.5 44.5 C35 47 37.5 49 41 49 C47 49 53 45 53 38 C53 28 40 20 32 8 Z"
            fill={fill}
          />
        </g>
      );
    case 'bastoni':
      // Classic Tunisian black club (Trefle / Bastoni)
      return (
        <g transform={transform}>
          <circle cx="32" cy="20" r="10.5" fill={fill} />
          <circle cx="20" cy="36" r="10.5" fill={fill} />
          <circle cx="44" cy="36" r="10.5" fill={fill} />
          <path d="M29 35 L35 35 L37 49 Q38.5 53.5 41 56 H23 Q25.5 53.5 27 49 Z" fill={fill} />
        </g>
      );
  }
}

// Exact pip coordinates matching Tunisian RT 40-card deck (including exact 7 layout from reference)
const PIP_LAYOUTS: Record<number, Array<[number, number, number?]>> = {
  1: [[50, 72, 0]],
  2: [
    [50, 33, 0],
    [50, 111, 180],
  ],
  3: [
    [50, 29, 0],
    [50, 72, 0],
    [50, 115, 180],
  ],
  4: [
    [29, 32, 0],
    [71, 32, 0],
    [29, 112, 180],
    [71, 112, 180],
  ],
  5: [
    [29, 31, 0],
    [71, 31, 0],
    [50, 72, 0],
    [29, 113, 180],
    [71, 113, 180],
  ],
  6: [
    [29, 29, 0],
    [71, 29, 0],
    [29, 72, 0],
    [71, 72, 0],
    [29, 115, 180],
    [71, 115, 180],
  ],
  7: [
    [29, 28, 0],
    [71, 28, 0],
    [50, 48, 0],
    [29, 69, 0],
    [71, 69, 0],
    [29, 114, 180],
    [71, 114, 180],
  ],
};

function CourtHalf({
  suit,
  value,
}: {
  suit: Suit;
  value: 8 | 9 | 10;
}) {
  return (
    <g>
      {/* Suit pip in top-left inside black frame */}
      <SuitShape suit={suit} cx={20} cy={22} scale={0.34} />

      {value === 10 && (
        /* 10 = Roi (King) - Classic Red / Green / Gold / Black line-art */
        <g>
          {/* Crown */}
          <polygon
            points="43,18 44,12 48,15 51,10 55,15 59,12 60,18"
            fill="#f5c118"
            stroke="#000"
            strokeWidth="1.2"
          />
          {/* Hair & Bearded Face */}
          <path d="M40 20 Q36 32 39 40 L44 38 L44 22 Z" fill="#fff" stroke="#000" strokeWidth="1.1" />
          <path d="M63 20 Q67 32 64 40 L59 38 L59 22 Z" fill="#fff" stroke="#000" strokeWidth="1.1" />
          <circle cx="51.5" cy="26" r="7" fill="#fff" stroke="#000" strokeWidth="1.2" />
          <path d="M45.5 28 Q51.5 36 57.5 28 L55 34 L48 34 Z" fill="#fff" stroke="#000" strokeWidth="1" />
          <circle cx="49" cy="24.5" r="0.9" fill="#000" />
          <circle cx="54" cy="24.5" r="0.9" fill="#000" />

          {/* Royal Robe (Red cloak, Green sleeve, Black collar, Gold trim) */}
          <path d="M31 43 Q42 33 52 35 L68 35 Q76 46 74 72 H28 Q29 52 31 43 Z" fill="#e21b1b" stroke="#000" strokeWidth="1.3" />
          <path d="M43 35 L60 35 L58 72 L45 72 Z" fill="#0d0d0d" />
          <path d="M27 42 Q34 38 41 44 L38 61 L25 56 Z" fill="#4c9648" stroke="#000" strokeWidth="1.2" />
          {/* Gold sash & diagonal trim */}
          <path d="M28 65 L68 41 L71 46 L31 70 Z" fill="#0d0d0d" stroke="#f5c118" strokeWidth="1" />
          <circle cx="48" cy="54" r="1.4" fill="#fff" />
          <circle cx="54" cy="50.5" r="1.4" fill="#fff" />
          <circle cx="60" cy="47" r="1.4" fill="#fff" />

          {/* Scepter held in left hand */}
          <rect x="20" y="34" width="3.5" height="27" rx="1.5" fill="#f5c118" stroke="#000" strokeWidth="1.1" />
          <circle cx="21.75" cy="33" r="2.6" fill="#f5c118" stroke="#000" strokeWidth="1.1" />
          <rect x="18.5" y="54" width="6.5" height="5" rx="2" fill="#fff" stroke="#000" strokeWidth="1.1" />
        </g>
      )}

      {value === 9 && (
        /* 9 = Dame (Queen) - Classic Red / Green / Gold / Black line-art */
        <g>
          {/* Queen Crown & Veil */}
          <polygon
            points="44,18 46,12 51,16 56,12 58,18"
            fill="#f5c118"
            stroke="#000"
            strokeWidth="1.2"
          />
          <path d="M40 19 Q35 30 39 39 L44 37 Z" fill="#f5c118" stroke="#000" strokeWidth="1.1" />
          <path d="M62 19 Q67 30 63 39 L58 37 Z" fill="#f5c118" stroke="#000" strokeWidth="1.1" />
          <circle cx="51" cy="26" r="6.8" fill="#fff" stroke="#000" strokeWidth="1.2" />
          <circle cx="48.5" cy="25" r="0.9" fill="#000" />
          <circle cx="53.5" cy="25" r="0.9" fill="#000" />
          <path d="M49 29 Q51 30.5 53 29" fill="none" stroke="#e21b1b" strokeWidth="1" />

          {/* Gown */}
          <path d="M33 41 Q43 34 51 35 Q61 34 70 42 L73 72 H29 Z" fill="#4c9648" stroke="#000" strokeWidth="1.3" />
          <path d="M44 36 L58 36 L62 72 H40 Z" fill="#e21b1b" stroke="#000" strokeWidth="1.1" />
          <path d="M47 36 L55 36 L54 72 H48 Z" fill="#f5c118" stroke="#000" strokeWidth="1" />
          {/* Flower held in hand */}
          <line x1="25" y1="42" x2="29" y2="62" stroke="#4c9648" strokeWidth="1.8" />
          <circle cx="24" cy="40" r="4" fill="#e21b1b" stroke="#000" strokeWidth="1" />
          <circle cx="24" cy="40" r="1.4" fill="#f5c118" />
        </g>
      )}

      {value === 8 && (
        /* 8 = Valet (Jack) - Classic Red / Green / Gold / Black line-art */
        <g>
          {/* Plumed Cap */}
          <path d="M41 19 Q51 10 61 19 Z" fill="#e21b1b" stroke="#000" strokeWidth="1.2" />
          <path d="M58 14 Q67 10 66 20" fill="none" stroke="#f5c118" strokeWidth="2.4" />
          {/* Face */}
          <circle cx="51" cy="26" r="6.8" fill="#fff" stroke="#000" strokeWidth="1.2" />
          <circle cx="48.5" cy="25" r="0.9" fill="#000" />
          <circle cx="53.5" cy="25" r="0.9" fill="#000" />
          {/* Tunic */}
          <path d="M34 40 Q43 34 51 35 Q60 34 68 41 L71 72 H31 Z" fill="#f5c118" stroke="#000" strokeWidth="1.3" />
          <path d="M43 36 L59 36 L57 72 H45 Z" fill="#4c9648" stroke="#000" strokeWidth="1.1" />
          <path d="M30 43 L40 42 L38 60 L27 57 Z" fill="#e21b1b" stroke="#000" strokeWidth="1.1" />
          {/* Halberd / Staff */}
          <line x1="23" y1="30" x2="23" y2="70" stroke="#000" strokeWidth="1.8" />
          <polygon points="23,28 28,36 23,41 18,36" fill="#f5c118" stroke="#000" strokeWidth="1" />
        </g>
      )}
    </g>
  );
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
          {/* Exact Tunisian "RT" Red Lattice Card Back */}
          <svg viewBox="0 0 80 116" className="chkoba-back-svg" aria-hidden="true">
            <rect x="0" y="0" width="80" height="116" fill="#ffffff" />
            <pattern id={`rt-${uid}`} width="12" height="14" patternUnits="userSpaceOnUse">
              <path
                d="M0 3.5 L3.5 0 L8.5 0 L12 3.5 L12 10.5 L8.5 14 L3.5 14 L0 10.5 Z"
                fill="none"
                stroke="#ff1a1a"
                strokeWidth="0.7"
              />
              <polygon points="6,0 7.2,1.5 6,3 4.8,1.5" fill="#ff1a1a" />
              <polygon points="0,7 1.3,8.5 0,10" fill="#ff1a1a" />
              <polygon points="12,7 10.7,8.5 12,10" fill="#ff1a1a" />
              <text
                x="6"
                y="9.3"
                textAnchor="middle"
                fontFamily="Arial, sans-serif"
                fontWeight="700"
                fontSize="5.2"
                fill="#ff1a1a"
              >
                RT
              </text>
            </pattern>
            <rect x="5" y="5" width="70" height="106" fill={`url(#rt-${uid})`} stroke="#000000" strokeWidth="1.8" />
          </svg>
        </div>
      </div>
    );
  }

  const hayya = isHayya(card);
  const Tag = onClick ? 'button' : 'div';
  const pips = PIP_LAYOUTS[card.value];

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={classes}
      onClick={disabled ? undefined : onClick}
      disabled={onClick ? disabled : undefined}
      aria-label={`${card.value} of ${card.suit}`}
    >
      <svg viewBox="0 0 100 144" className="chkoba-face-svg" aria-hidden="true">
        <defs>
          <clipPath id={`top-${uid}`}>
            <rect x="7" y="7" width="86" height="65" />
          </clipPath>
          <clipPath id={`inner-${uid}`}>
            <rect x="7" y="7" width="86" height="130" />
          </clipPath>
        </defs>

        {/* Crisp white Tunisian card background */}
        <rect x="0" y="0" width="100" height="144" rx="6" fill="#ffffff" />

        {/* Sharp black inner border (exact match to Tunisian RT deck) */}
        <rect
          x="6.5"
          y="6.5"
          width="87"
          height="131"
          fill={hayya ? '#fffdf3' : '#ffffff'}
          stroke="#000000"
          strokeWidth="2.1"
        />

        {card.value >= 8 ? (
          <g clipPath={`url(#inner-${uid})`}>
            {/* Top-half court illustration */}
            <g clipPath={`url(#top-${uid})`}>
              <CourtHalf suit={card.suit} value={card.value as 8 | 9 | 10} />
            </g>
            {/* Mirrored bottom-half court illustration */}
            <g transform="rotate(180 50 72)" clipPath={`url(#top-${uid})`}>
              <CourtHalf suit={card.suit} value={card.value as 8 | 9 | 10} />
            </g>
            {/* Center divider hairline */}
            <line x1="6.5" y1="72" x2="93.5" y2="72" stroke="#000000" strokeWidth="0.9" opacity="0.28" />
          </g>
        ) : (
          <g>
            {pips?.map(([x, y, rot = 0], idx) => (
              <SuitShape
                key={idx}
                suit={card.suit}
                cx={x}
                cy={y}
                scale={card.value === 1 ? 0.95 : 0.45}
                rotation={rot}
              />
            ))}
          </g>
        )}
      </svg>
    </Tag>
  );
};
