export type Suit = 'dinari' | 'kopa' | 'spada' | 'bastoni';

export type CardValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface Card {
  id: string;
  suit: Suit;
  value: CardValue;
}

export type GameMode = '1v1-bot' | '2v2-bot' | '1v1-local' | '2v2-local' | '1v1-online' | '2v2-online';

export type AIDifficulty = 'easy' | 'medium' | 'hard';

export type TeamId = 0 | 1;

export interface Player {
  id: number; // 0..1 (1v1) or 0..3 (2v2)
  name: string;
  team: TeamId;
  isBot: boolean;
  hand: Card[];
  peerId?: string;
}

export interface TeamPile {
  captured: Card[];
  chkobas: number;
}

export interface RoundBreakdown {
  roundNumber: number;
  cartaWinner: TeamId | null;
  dinariWinner: TeamId | null;
  hayyaWinner: TeamId | null;
  bermilaWinner: TeamId | null;
  counts: [
    {
      cards: number;
      dinari: number;
      sevens: number;
      sixes: number;
      hasHayya: boolean;
      chkobas: number;
      roundPoints: number;
    },
    {
      cards: number;
      dinari: number;
      sevens: number;
      sixes: number;
      hasHayya: boolean;
      chkobas: number;
      roundPoints: number;
    }
  ];
}

export interface LastActionInfo {
  playerId: number;
  playerName: string;
  playedCard: Card;
  capturedCards: Card[];
  isChkoba: boolean;
  isHayyaCaptured: boolean;
  timestamp: number;
}

export interface GameState {
  mode: GameMode;
  difficulty: AIDifficulty;
  targetScore: 11 | 21;
  roundNumber: number;
  dealerIndex: number;
  currentTurn: number;
  players: Player[];
  deck: Card[];
  table: Card[];
  teamPiles: [TeamPile, TeamPile];
  scores: [number, number];
  lastCapturerTeam: TeamId | null;
  phase: 'playing' | 'round_end' | 'match_end';
  winnerTeam: TeamId | null;
  lastRoundBreakdown: RoundBreakdown | null;
  lastAction: LastActionInfo | null;
  dealCountInRound: number;
  /** Used in local pass-and-play to avoid showing next human's hand immediately */
  passDeviceToPlayer: number | null;
}
