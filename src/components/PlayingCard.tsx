import React from 'react';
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
  switch (suit) {
    case 'dinari':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id="coinGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff1a8" />
              <stop offset="55%" stopColor="#e3a82b" />
              <stop offset="100%" stopColor="#9c650d" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="26" fill="url(#coinGrad)" stroke="#7a4c06" strokeWidth="3" />
          <circle cx="32" cy="32" r="19" fill="none" stroke="#fff4c4" strokeWidth="1.6" strokeDasharray="3 2" />
          <polygon
            points="32,14 37,25 49,25 39,33 43,45 32,38 21,45 25,33 15,25 27,25"
            fill="#a4251d"
            stroke="#731610"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="31" r="4" fill="#ffe68a" />
        </svg>
      );
    case 'kopa':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="cupGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5c65c" />
              <stop offset="50%" stopColor="#c9362b" />
              <stop offset="100%" stopColor="#7c1812" />
            </linearGradient>
          </defs>
          <path
            d="M16 14 H48 L44 30 C42 38 37 42 32 42 C27 42 22 38 20 30 Z"
            fill="url(#cupGrad)"
            stroke="#5c130e"
            strokeWidth="2.5"
          />
          <ellipse cx="32" cy="14" rx="16" ry="4" fill="#f7d374" stroke="#6c450a" strokeWidth="2" />
          <rect x="29" y="41" width="6" height="10" rx="2" fill="#d49c33" stroke="#6c450a" strokeWidth="1.5" />
          <path d="M20 53 H44 L41 49 H23 Z" fill="#e5b347" stroke="#6c450a" strokeWidth="2" />
          <circle cx="32" cy="27" r="4.5" fill="#fff2c2" opacity="0.85" />
        </svg>
      );
    case 'spada':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e8f3f8" />
              <stop offset="50%" stopColor="#8faec4" />
              <stop offset="100%" stopColor="#264b68" />
            </linearGradient>
          </defs>
          <path
            d="M32 7 L39 20 L36 44 H28 L25 20 Z"
            fill="url(#bladeGrad)"
            stroke="#163247"
            strokeWidth="2.4"
          />
          <line x1="32" y1="12" x2="32" y2="41" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
          <rect x="17" y="43" width="30" height="5" rx="2.5" fill="#d9a134" stroke="#6c450a" strokeWidth="1.8" />
          <rect x="29" y="48" width="6" height="9" rx="2" fill="#7c281f" stroke="#42120d" strokeWidth="1.6" />
          <circle cx="32" cy="58" r="3.5" fill="#e6b64c" stroke="#6c450a" strokeWidth="1.5" />
        </svg>
      );
    case 'bastoni':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="clubGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a86d32" />
              <stop offset="50%" stopColor="#6b3e17" />
              <stop offset="100%" stopColor="#43230a" />
            </linearGradient>
          </defs>
          <path
            d="M27 10 C25 18 28 38 29 55 H35 C36 38 39 18 37 10 C35 7 29 7 27 10 Z"
            fill="url(#clubGrad)"
            stroke="#2f1806"
            strokeWidth="2.2"
          />
          <path d="M26 23 C19 19 16 14 20 11 C24 12 27 17 28 22 Z" fill="#2e7d47" stroke="#184727" strokeWidth="1.5" />
          <path d="M38 30 C45 26 48 21 44 18 C40 19 37 24 36 29 Z" fill="#3a9456" stroke="#184727" strokeWidth="1.5" />
          <circle cx="32" cy="14" r="2.2" fill="#d9a24b" />
          <circle cx="32" cy="37" r="2.2" fill="#d9a24b" />
        </svg>
      );
  }
}

function getSuitColor(suit: Suit): string {
  switch (suit) {
    case 'dinari':
      return '#b36b00';
    case 'kopa':
      return '#a9231b';
    case 'spada':
      return '#1a4a6e';
    case 'bastoni':
      return '#236339';
  }
}

function getRankBadge(value: number): string {
  if (value === 8) return '8·J';
  if (value === 9) return '9·Q';
  if (value === 10) return '10·K';
  return String(value);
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
          <svg viewBox="0 0 80 116" className="chkoba-back-svg" aria-hidden="true">
            <rect x="4" y="4" width="72" height="108" rx="7" fill="#103b2e" stroke="#d8a541" strokeWidth="2.5" />
            <rect x="9" y="9" width="62" height="98" rx="4" fill="none" stroke="#d8a541" strokeWidth="1" opacity="0.7" />
            <g transform="translate(40 58)">
              <polygon points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6" fill="#d8a541" opacity="0.9" />
              <polygon
                points="0,-16 11,-11 16,0 11,11 0,16 -11,11 -16,0 -11,-11"
                fill="none"
                stroke="#f8df97"
                strokeWidth="1.5"
              />
              <circle cx="0" cy="0" r="5" fill="#145643" stroke="#f8df97" strokeWidth="1.2" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  const color = getSuitColor(card.suit);
  const rankText = getRankBadge(card.value);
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
      <div className="chkoba-card-inner">
        <div className="chkoba-card-corner chkoba-card-corner--top">
          <span className="chkoba-card-num">{rankText}</span>
          <SuitIcon suit={card.suit} size={size === 'sm' ? 12 : 15} />
        </div>

        <div className="chkoba-card-center">
          {card.value >= 8 && (
            <span className="chkoba-royal-crown" aria-hidden="true">
              {card.value === 10 ? '♛' : card.value === 9 ? '♕' : '⚔'}
            </span>
          )}
          <SuitIcon suit={card.suit} size={size === 'lg' ? 44 : size === 'sm' ? 24 : 34} />
          {hayya && <span className="chkoba-hayya-tag">★ HAYYA</span>}
        </div>

        <div className="chkoba-card-corner chkoba-card-corner--bottom">
          <span className="chkoba-card-num">{rankText}</span>
          <SuitIcon suit={card.suit} size={size === 'sm' ? 12 : 15} />
        </div>
      </div>
    </Tag>
  );
};
