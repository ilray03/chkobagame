import {
  computeRoundBreakdown,
  createDeck,
  createInitialGameState,
  getValidCaptures,
  playCardMove,
} from '../src/engine/chkoba';
import { chooseAIMove } from '../src/engine/ai';

function assertEqual<T>(actual: T, expected: T, message: string) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`${message} (expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)})`);
  }
}

function assertOk(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

// 1. Deck integrity
const deck = createDeck();
assertEqual(deck.length, 40, 'Chkoba deck must have 40 cards');
assertEqual(new Set(deck.map((c) => c.id)).size, 40, 'All 40 cards must be unique');

// 2. Initial deal 1v1 and 2v2
const state1v1 = createInitialGameState({
  mode: '1v1-bot',
  difficulty: 'medium',
  targetScore: 11,
});
assertEqual(state1v1.table.length, 4, '1v1 initial table should have 4 cards');
assertEqual(state1v1.players[0].hand.length, 3, '1v1 player 0 should have 3 cards');
assertEqual(state1v1.players[1].hand.length, 3, '1v1 player 1 should have 3 cards');
assertEqual(state1v1.deck.length, 30, '1v1 remaining deck should have 30 cards');

const state2v2 = createInitialGameState({
  mode: '2v2-bot',
  difficulty: 'hard',
  targetScore: 21,
});
assertEqual(state2v2.players.length, 4, '2v2 should have 4 players');
assertEqual(state2v2.table.length, 4, '2v2 initial table should have 4 cards');
assertEqual(state2v2.deck.length, 24, '2v2 remaining deck should have 24 cards');

// 3. Exact match priority over sum capture
const tableWithExactAndSum = [
  { id: 'kopa-7', suit: 'kopa' as const, value: 7 as const },
  { id: 'spada-3', suit: 'spada' as const, value: 3 as const },
  { id: 'bastoni-4', suit: 'bastoni' as const, value: 4 as const },
];
const playedSeven = { id: 'dinari-7', suit: 'dinari' as const, value: 7 as const };
const exactCaps = getValidCaptures(playedSeven, tableWithExactAndSum);
assertEqual(exactCaps.length, 1, 'Exact match should override multi-card sums');
assertEqual(
  exactCaps[0].map((c) => c.id),
  ['kopa-7'],
  'Single exact match must take priority over 3+4 sum'
);

// 4. Multi-card sum capture when no exact single match exists
const tableSumOnly = [
  { id: 'spada-3', suit: 'spada' as const, value: 3 as const },
  { id: 'bastoni-4', suit: 'bastoni' as const, value: 4 as const },
  { id: 'kopa-2', suit: 'kopa' as const, value: 2 as const },
  { id: 'dinari-5', suit: 'dinari' as const, value: 5 as const },
];
const sumCaps = getValidCaptures(playedSeven, tableSumOnly);
assertEqual(sumCaps.length, 2, 'Should find 3+4 and 2+5');

// 5. Full simulated 1v1 AI vs AI match finishes a round cleanly with 40 cards accounted for
let sim = createInitialGameState({
  mode: '1v1-bot',
  difficulty: 'hard',
  targetScore: 11,
});
sim.players[0].isBot = true;
let safety = 0;
while (sim.phase === 'playing' && safety < 100) {
  const move = chooseAIMove(sim, sim.currentTurn);
  sim = playCardMove(sim, sim.currentTurn, move.cardId, move.captureIds);
  safety++;
}
assertOk(sim.phase === 'round_end' || sim.phase === 'match_end', 'Round should finish');
assertEqual(
  sim.teamPiles[0].captured.length + sim.teamPiles[1].captured.length,
  40,
  'All 40 cards must be accounted for at round end'
);

// 6. Full simulated 2v2 AI vs AI match finishes a round cleanly with 40 cards accounted for
let sim2v2 = createInitialGameState({
  mode: '2v2-bot',
  difficulty: 'medium',
  targetScore: 21,
});
sim2v2.players[0].isBot = true;
let safety2 = 0;
while (sim2v2.phase === 'playing' && safety2 < 100) {
  const move = chooseAIMove(sim2v2, sim2v2.currentTurn);
  sim2v2 = playCardMove(sim2v2, sim2v2.currentTurn, move.cardId, move.captureIds);
  safety2++;
}
assertOk(sim2v2.phase === 'round_end' || sim2v2.phase === 'match_end', '2v2 round should finish');
assertEqual(
  sim2v2.teamPiles[0].captured.length + sim2v2.teamPiles[1].captured.length,
  40,
  '2v2 must account for all 40 cards at round end'
);

// 7. Bermila tiebreaker on 6s when 7s are tied (2 vs 2)
const mockBreakdown = computeRoundBreakdown(state1v1, [
  {
    captured: [
      { id: 'dinari-7', suit: 'dinari', value: 7 },
      { id: 'kopa-7', suit: 'kopa', value: 7 },
      { id: 'spada-6', suit: 'spada', value: 6 },
      { id: 'kopa-6', suit: 'kopa', value: 6 },
    ],
    chkobas: 1,
  },
  {
    captured: [
      { id: 'spada-7', suit: 'spada', value: 7 },
      { id: 'bastoni-7', suit: 'bastoni', value: 7 },
      { id: 'dinari-6', suit: 'dinari', value: 6 },
    ],
    chkobas: 0,
  },
]);
assertEqual(mockBreakdown.bermilaWinner, 0, 'Team 0 should win Bermila via 6s tiebreaker');
assertEqual(mockBreakdown.hayyaWinner, 0, 'Team 0 holds El Hayya');

console.log('ALL CHKOBA ENGINE & AI TESTS PASSED!');
