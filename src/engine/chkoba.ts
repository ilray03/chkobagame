import {
  AIDifficulty,
  Card,
  CardValue,
  GameMode,
  GameState,
  Player,
  RoundBreakdown,
  Suit,
  TeamId,
} from './types';

export const SUITS: Suit[] = ['dinari', 'kopa', 'spada', 'bastoni'];
export const VALUES: CardValue[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function isHayya(card: Card): boolean {
  return card.suit === 'dinari' && card.value === 7;
}

export function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const value of VALUES) {
      deck.push({
        id: `${suit}-${value}`,
        suit,
        value,
      });
    }
  }
  return deck;
}

export function shuffleDeck(cards: Card[]): Card[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hasThreeOfAKind(cards: Card[]): boolean {
  const counts: Record<number, number> = {};
  for (const c of cards) {
    counts[c.value] = (counts[c.value] || 0) + 1;
    if (counts[c.value] >= 3) return true;
  }
  return false;
}

export function isTeamMode(mode: GameMode): boolean {
  return mode.startsWith('2v2');
}

export function isLocalMode(mode: GameMode): boolean {
  return mode.endsWith('local');
}

export function isOnlineMode(mode: GameMode): boolean {
  return mode.endsWith('online');
}

export interface CreateGameOptions {
  mode: GameMode;
  difficulty: AIDifficulty;
  targetScore: 11 | 21;
  playerNames?: string[];
}

export function createInitialGameState(options: CreateGameOptions): GameState {
  const { mode, difficulty, targetScore, playerNames } = options;
  const teamMode = isTeamMode(mode);
  const count = teamMode ? 4 : 2;

  const defaultNames = (() => {
    if (mode === '1v1-bot') return ['You', 'Chikha Bot'];
    if (mode === '2v2-bot') return ['You', 'Bot East', 'Partner Bot', 'Bot West'];
    if (mode === '1v1-local') return ['Player 1', 'Player 2'];
    if (mode === '2v2-local') return ['Player 1 (A)', 'Player 2 (B)', 'Player 3 (A)', 'Player 4 (B)'];
    if (mode === '1v1-online') return ['Host', 'Guest'];
    return ['Seat 1 (A)', 'Seat 2 (B)', 'Seat 3 (A)', 'Seat 4 (B)'];
  })();

  const players: Player[] = Array.from({ length: count }, (_, idx) => {
    const team: TeamId = (idx % 2) as TeamId;
    const isBot =
      (mode === '1v1-bot' && idx === 1) ||
      (mode === '2v2-bot' && idx !== 0);
    return {
      id: idx,
      name: playerNames?.[idx] || defaultNames[idx],
      team,
      isBot,
      hand: [],
    };
  });

  const baseState: GameState = {
    mode,
    difficulty,
    targetScore,
    roundNumber: 1,
    dealerIndex: 0,
    currentTurn: 1 % count,
    players,
    deck: [],
    table: [],
    teamPiles: [
      { captured: [], chkobas: 0 },
      { captured: [], chkobas: 0 },
    ],
    scores: [0, 0],
    lastCapturerTeam: null,
    phase: 'playing',
    winnerTeam: null,
    lastRoundBreakdown: null,
    lastAction: null,
    dealCountInRound: 0,
    passDeviceToPlayer: null,
  };

  return startNewRound(baseState, true);
}

export function startNewRound(state: GameState, isFirstRound = false): GameState {
  let shuffled = shuffleDeck(createDeck());
  // Ensure initial 4 table cards don't have 3+ of the same rank (traditional fairness)
  let guard = 0;
  while (hasThreeOfAKind(shuffled.slice(0, 4)) && guard < 15) {
    shuffled = shuffleDeck(shuffled);
    guard++;
  }

  const table = shuffled.slice(0, 4);
  let cursor = 4;

  const players = state.players.map((p) => {
    const hand = shuffled.slice(cursor, cursor + 3);
    cursor += 3;
    return { ...p, hand };
  });

  const deck = shuffled.slice(cursor);
  const count = players.length;
  const dealerIndex = isFirstRound ? 0 : (state.dealerIndex + 1) % count;
  const firstTurn = (dealerIndex + 1) % count;

  const needsPassVeil = isLocalMode(state.mode);

  return {
    ...state,
    roundNumber: isFirstRound ? 1 : state.roundNumber + 1,
    dealerIndex,
    currentTurn: firstTurn,
    players,
    deck,
    table,
    teamPiles: [
      { captured: [], chkobas: 0 },
      { captured: [], chkobas: 0 },
    ],
    lastCapturerTeam: null,
    phase: 'playing',
    lastAction: null,
    dealCountInRound: 1,
    passDeviceToPlayer: needsPassVeil ? firstTurn : null,
  };
}

/**
 * Returns all valid capture combinations on the table for a played card.
 * Authentic Tunisian Chkoba rule:
 * 1) If one or more single cards match playedCard.value, ONLY single-card exact matches are valid.
 * 2) Otherwise, any subset of >= 2 table cards summing to playedCard.value is valid.
 * 3) Returns [] if no capture is possible (card must be dropped).
 */
export function getValidCaptures(playedCard: Card, table: Card[]): Card[][] {
  const exactSingles = table.filter((c) => c.value === playedCard.value);
  if (exactSingles.length > 0) {
    return exactSingles.map((c) => [c]);
  }

  const results: Card[][] = [];
  const target = playedCard.value;

  function backtrack(startIdx: number, currentSum: number, chosen: Card[]) {
    if (currentSum === target && chosen.length >= 2) {
      results.push([...chosen]);
      return;
    }
    if (currentSum >= target) return;

    for (let i = startIdx; i < table.length; i++) {
      const card = table[i];
      if (currentSum + card.value <= target) {
        chosen.push(card);
        backtrack(i + 1, currentSum + card.value, chosen);
        chosen.pop();
      }
    }
  }

  backtrack(0, 0, []);
  return results;
}

export function isLastPlayOfRound(state: GameState): boolean {
  if (state.deck.length > 0) return false;
  const totalCardsInHands = state.players.reduce((sum, p) => sum + p.hand.length, 0);
  return totalCardsInHands === 1;
}

export function computeRoundBreakdown(
  state: GameState,
  finalPiles: [GameState['teamPiles'][0], GameState['teamPiles'][1]]
): RoundBreakdown {
  const stats = finalPiles.map((pile) => {
    const cards = pile.captured.length;
    const dinari = pile.captured.filter((c) => c.suit === 'dinari').length;
    const sevens = pile.captured.filter((c) => c.value === 7).length;
    const sixes = pile.captured.filter((c) => c.value === 6).length;
    const hasHayya = pile.captured.some(isHayya);
    const chkobas = pile.chkobas;
    return {
      cards,
      dinari,
      sevens,
      sixes,
      hasHayya,
      chkobas,
      roundPoints: chkobas,
    };
  }) as RoundBreakdown['counts'];

  const cartaWinner: TeamId | null =
    stats[0].cards > stats[1].cards ? 0 : stats[1].cards > stats[0].cards ? 1 : null;
  if (cartaWinner !== null) stats[cartaWinner].roundPoints += 1;

  const dinariWinner: TeamId | null =
    stats[0].dinari > stats[1].dinari ? 0 : stats[1].dinari > stats[0].dinari ? 1 : null;
  if (dinariWinner !== null) stats[dinariWinner].roundPoints += 1;

  const hayyaWinner: TeamId | null = stats[0].hasHayya ? 0 : stats[1].hasHayya ? 1 : null;
  if (hayyaWinner !== null) stats[hayyaWinner].roundPoints += 1;

  let bermilaWinner: TeamId | null = null;
  if (stats[0].sevens > stats[1].sevens) {
    bermilaWinner = 0;
  } else if (stats[1].sevens > stats[0].sevens) {
    bermilaWinner = 1;
  } else if (stats[0].sixes > stats[1].sixes) {
    bermilaWinner = 0;
  } else if (stats[1].sixes > stats[0].sixes) {
    bermilaWinner = 1;
  }
  if (bermilaWinner !== null) stats[bermilaWinner].roundPoints += 1;

  return {
    roundNumber: state.roundNumber,
    cartaWinner,
    dinariWinner,
    hayyaWinner,
    bermilaWinner,
    counts: stats,
  };
}

export function playCardMove(
  state: GameState,
  playerId: number,
  cardId: string,
  chosenCaptureIds?: string[]
): GameState {
  if (state.phase !== 'playing' || state.currentTurn !== playerId) {
    return state;
  }

  const player = state.players[playerId];
  const cardIndex = player.hand.findIndex((c) => c.id === cardId);
  if (cardIndex === -1) return state;

  const playedCard = player.hand[cardIndex];
  const validCaptures = getValidCaptures(playedCard, state.table);

  let capturedCards: Card[] = [];
  if (validCaptures.length > 0) {
    if (chosenCaptureIds && chosenCaptureIds.length > 0) {
      const chosenSet = new Set(chosenCaptureIds);
      const matchedOption = validCaptures.find(
        (opt) => opt.length === chosenSet.size && opt.every((c) => chosenSet.has(c.id))
      );
      capturedCards = matchedOption ?? validCaptures[0];
    } else {
      capturedCards = validCaptures[0];
    }
  }

  const capturedIds = new Set(capturedCards.map((c) => c.id));
  const nextTable =
    capturedCards.length > 0
      ? state.table.filter((c) => !capturedIds.has(c.id))
      : [...state.table, playedCard];

  const lastPlay = isLastPlayOfRound(state);
  const isChkoba = capturedCards.length > 0 && nextTable.length === 0 && !lastPlay;
  const isHayyaCaptured = capturedCards.some(isHayya) || (capturedCards.length > 0 && isHayya(playedCard));

  const nextPlayers = state.players.map((p, idx) =>
    idx === playerId ? { ...p, hand: p.hand.filter((c) => c.id !== cardId) } : p
  );

  const nextPiles: [GameState['teamPiles'][0], GameState['teamPiles'][1]] = [
    { ...state.teamPiles[0], captured: [...state.teamPiles[0].captured] },
    { ...state.teamPiles[1], captured: [...state.teamPiles[1].captured] },
  ];

  let nextLastCapturer = state.lastCapturerTeam;
  if (capturedCards.length > 0) {
    nextPiles[player.team].captured.push(playedCard, ...capturedCards);
    if (isChkoba) {
      nextPiles[player.team].chkobas += 1;
    }
    nextLastCapturer = player.team;
  }

  const lastAction = {
    playerId,
    playerName: player.name,
    playedCard,
    capturedCards,
    isChkoba,
    isHayyaCaptured,
    timestamp: Date.now(),
  };

  // Check if all hands are empty
  const allHandsEmpty = nextPlayers.every((p) => p.hand.length === 0);

  if (allHandsEmpty) {
    // If deck still has cards, deal 3 to each player
    if (state.deck.length >= nextPlayers.length * 3) {
      let cursor = 0;
      const dealtPlayers = nextPlayers.map((p) => {
        const hand = state.deck.slice(cursor, cursor + 3);
        cursor += 3;
        return { ...p, hand };
      });
      const remainingDeck = state.deck.slice(cursor);
      const nextTurn = (playerId + 1) % nextPlayers.length;
      return {
        ...state,
        players: dealtPlayers,
        deck: remainingDeck,
        table: nextTable,
        teamPiles: nextPiles,
        lastCapturerTeam: nextLastCapturer,
        currentTurn: nextTurn,
        lastAction,
        dealCountInRound: state.dealCountInRound + 1,
        passDeviceToPlayer: isLocalMode(state.mode) ? nextTurn : null,
      };
    }

    // End of Round! Remaining table cards go to lastCapturerTeam
    if (nextTable.length > 0 && nextLastCapturer !== null) {
      nextPiles[nextLastCapturer].captured.push(...nextTable);
    }

    const breakdown = computeRoundBreakdown(state, nextPiles);
    const nextScores: [number, number] = [
      state.scores[0] + breakdown.counts[0].roundPoints,
      state.scores[1] + breakdown.counts[1].roundPoints,
    ];

    const reachedTarget =
      nextScores[0] >= state.targetScore || nextScores[1] >= state.targetScore;
    const isTied = nextScores[0] === nextScores[1];
    const matchEnded = reachedTarget && !isTied;
    const winnerTeam: TeamId | null = matchEnded
      ? nextScores[0] > nextScores[1]
        ? 0
        : 1
      : null;

    return {
      ...state,
      players: nextPlayers,
      deck: [],
      table: [],
      teamPiles: nextPiles,
      scores: nextScores,
      lastCapturerTeam: nextLastCapturer,
      phase: matchEnded ? 'match_end' : 'round_end',
      winnerTeam,
      lastRoundBreakdown: breakdown,
      lastAction,
      passDeviceToPlayer: null,
    };
  }

  const nextTurn = (playerId + 1) % nextPlayers.length;
  return {
    ...state,
    players: nextPlayers,
    table: nextTable,
    teamPiles: nextPiles,
    lastCapturerTeam: nextLastCapturer,
    currentTurn: nextTurn,
    lastAction,
    passDeviceToPlayer: isLocalMode(state.mode) ? nextTurn : null,
  };
}
