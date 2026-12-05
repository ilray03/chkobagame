import { getValidCaptures, isHayya, isLastPlayOfRound } from './chkoba';
import { Card, GameState } from './types';

export interface AIMove {
  cardId: string;
  captureIds?: string[];
}

function scoreCapture(
  playedCard: Card,
  captured: Card[],
  tableAfter: Card[],
  isLastPlay: boolean
): number {
  let score = 0;

  // Chkoba sweep is huge!
  if (tableAfter.length === 0 && !isLastPlay) {
    score += 45;
  }

  const allTaken = [playedCard, ...captured];
  score += allTaken.length * 2.5;

  for (const c of allTaken) {
    if (isHayya(c)) score += 30;
    if (c.suit === 'dinari') score += 5.5;
    if (c.value === 7) score += 7;
    if (c.value === 6) score += 4;
  }

  // Hard AI also dislikes leaving a sum <= 10 on the table (Chkoba risk!)
  if (tableAfter.length > 0 && tableAfter.length <= 3) {
    const tableSum = tableAfter.reduce((acc, c) => acc + c.value, 0);
    if (tableSum <= 10) {
      score -= 10;
    }
  }

  return score;
}

function scoreDrop(card: Card, tableAfter: Card[], state: GameState): number {
  let penalty = 0;

  // Never drop El Hayya or valuable cards if avoidable
  if (isHayya(card)) penalty += 35;
  if (card.suit === 'dinari') penalty += 6;
  if (card.value === 7) penalty += 8;
  if (card.value === 6) penalty += 4.5;

  // Risk of giving opponent an easy Chkoba
  const tableSum = tableAfter.reduce((acc, c) => acc + c.value, 0);
  if (tableSum <= 10) {
    penalty += 18;
  }

  // In Hard mode, check if a card of `card.value` has already been captured/seen
  if (state.difficulty === 'hard') {
    const seenSameValue =
      state.teamPiles[0].captured.filter((c) => c.value === card.value).length +
      state.teamPiles[1].captured.filter((c) => c.value === card.value).length +
      state.table.filter((c) => c.value === card.value).length;
    // More already seen => safer to drop!
    penalty -= seenSameValue * 2.2;
  }

  return -penalty;
}

export function chooseAIMove(state: GameState, playerId: number): AIMove {
  const player = state.players[playerId];
  const hand = player.hand;
  if (hand.length === 0) {
    throw new Error('AI has no cards to play');
  }

  // Easy mode: 45% random move (still takes valid capture if that random card captures)
  if (state.difficulty === 'easy') {
    const capturingChoices: AIMove[] = [];
    for (const card of hand) {
      const caps = getValidCaptures(card, state.table);
      if (caps.length > 0) {
        capturingChoices.push({ cardId: card.id, captureIds: caps[0].map((c) => c.id) });
      }
    }
    if (capturingChoices.length > 0 && Math.random() < 0.65) {
      return capturingChoices[Math.floor(Math.random() * capturingChoices.length)];
    }
    const randomCard = hand[Math.floor(Math.random() * hand.length)];
    const caps = getValidCaptures(randomCard, state.table);
    return {
      cardId: randomCard.id,
      captureIds: caps[0]?.map((c) => c.id),
    };
  }

  const lastPlay = isLastPlayOfRound(state);
  let bestScore = -Infinity;
  let bestMove: AIMove = { cardId: hand[0].id };

  for (const card of hand) {
    const validCaptures = getValidCaptures(card, state.table);
    if (validCaptures.length > 0) {
      for (const option of validCaptures) {
        const optionIds = new Set(option.map((c) => c.id));
        const tableAfter = state.table.filter((c) => !optionIds.has(c.id));
        let moveScore = scoreCapture(card, option, tableAfter, lastPlay);
        if (state.difficulty === 'medium') {
          moveScore += (Math.random() - 0.5) * 4;
        }
        if (moveScore > bestScore) {
          bestScore = moveScore;
          bestMove = {
            cardId: card.id,
            captureIds: option.map((c) => c.id),
          };
        }
      }
    } else {
      const tableAfter = [...state.table, card];
      let moveScore = scoreDrop(card, tableAfter, state);
      if (state.difficulty === 'medium') {
        moveScore += (Math.random() - 0.5) * 4;
      }
      if (moveScore > bestScore) {
        bestScore = moveScore;
        bestMove = { cardId: card.id };
      }
    }
  }

  return bestMove;
}
