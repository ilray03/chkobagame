import React, { useEffect, useMemo, useState } from 'react';
import { Sparkles, Volume2, VolumeX, ArrowLeft, Layers, Trophy, MessageCircle } from 'lucide-react';
import { getValidCaptures, isTeamMode } from '../engine/chkoba';
import { Card, GameState } from '../engine/types';
import { Translations } from '../i18n/translations';
import { soundEngine } from '../audio/soundEngine';
import { PlayingCard, SuitIcon } from './PlayingCard';

interface GameTableProps {
  gameState: GameState;
  mySeatIndex: number; // In local mode, follows currentTurn; in bot mode, 0; in online mode, assigned seat
  isOnlineHost?: boolean;
  t: Translations;
  muted: boolean;
  onToggleMute: () => void;
  onPlayCard: (playerId: number, cardId: string, captureIds?: string[]) => void;
  onDismissPassVeil: () => void;
  onNextRound: () => void;
  onPlayAgain: () => void;
  onExitToLobby: () => void;
  onSendReaction?: (text: string) => void;
  reactionToast?: { sender: string; text: string } | null;
}

const REACTION_CHIPS = ['Chkoba! 🔥', 'Yaatik Essaha 👏', 'Sa7a! ☕', 'Malla L3ab! ⭐'];

export const GameTable: React.FC<GameTableProps> = ({
  gameState,
  mySeatIndex,
  isOnlineHost = true,
  t,
  muted,
  onToggleMute,
  onPlayCard,
  onDismissPassVeil,
  onNextRound,
  onPlayAgain,
  onExitToLobby,
  onSendReaction,
  reactionToast,
}) => {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [bannerText, setBannerText] = useState<{ title: string; type: 'chkoba' | 'hayya' } | null>(null);
  const [showReactions, setShowReactions] = useState(false);

  const teamMode = isTeamMode(gameState.mode);
  const activeSeat =
    gameState.mode.endsWith('local') ? gameState.currentTurn : mySeatIndex;

  const isMyTurn =
    gameState.phase === 'playing' &&
    gameState.passDeviceToPlayer === null &&
    gameState.currentTurn === activeSeat &&
    !gameState.players[activeSeat]?.isBot;

  const myPlayer = gameState.players[activeSeat];

  const selectedCard: Card | undefined = useMemo(
    () => myPlayer?.hand.find((c) => c.id === selectedCardId),
    [myPlayer, selectedCardId]
  );

  const validCaptures = useMemo(() => {
    if (!selectedCard || !isMyTurn) return [];
    return getValidCaptures(selectedCard, gameState.table);
  }, [selectedCard, gameState.table, isMyTurn]);

  const capturableCardIds = useMemo(() => {
    const ids = new Set<string>();
    for (const opt of validCaptures) {
      for (const c of opt) ids.add(c.id);
    }
    return ids;
  }, [validCaptures]);

  // Clear selection when turn changes
  useEffect(() => {
    setSelectedCardId(null);
  }, [gameState.currentTurn, gameState.roundNumber, gameState.phase]);

  // Sound + banner notifications on lastAction
  useEffect(() => {
    const action = gameState.lastAction;
    if (!action) return;

    if (action.isChkoba) {
      soundEngine.play('chkoba');
      setBannerText({ title: `${action.playerName}: ${t.chkobaBanner}`, type: 'chkoba' });
      const timer = setTimeout(() => setBannerText(null), 2400);
      return () => clearTimeout(timer);
    }
    if (action.isHayyaCaptured) {
      soundEngine.play('hayya');
      setBannerText({ title: `${action.playerName}: ${t.hayyaBanner}`, type: 'hayya' });
      const timer = setTimeout(() => setBannerText(null), 2200);
      return () => clearTimeout(timer);
    }
    if (action.capturedCards.length > 0) {
      soundEngine.play('capture');
    } else {
      soundEngine.play('drop');
    }
  }, [gameState.lastAction, t.chkobaBanner, t.hayyaBanner]);

  // Round/match end sound
  useEffect(() => {
    if (gameState.phase === 'round_end') {
      soundEngine.play('roundEnd');
    } else if (gameState.phase === 'match_end') {
      const myTeam = gameState.players[activeSeat]?.team ?? 0;
      soundEngine.play(gameState.winnerTeam === myTeam ? 'win' : 'lose');
    }
  }, [gameState.phase, gameState.winnerTeam, gameState.players, activeSeat]);

  const handleCardClick = (card: Card) => {
    if (!isMyTurn) return;

    if (selectedCardId === card.id) {
      // Second tap on same card: quick execute if unambiguous (0 or 1 capture option)
      if (validCaptures.length === 0) {
        onPlayCard(activeSeat, card.id);
        setSelectedCardId(null);
      } else if (validCaptures.length === 1) {
        onPlayCard(
          activeSeat,
          card.id,
          validCaptures[0].map((c) => c.id)
        );
        setSelectedCardId(null);
      }
      return;
    }

    soundEngine.play('select');
    setSelectedCardId(card.id);
  };

  const handleTableCardClick = (tableCard: Card) => {
    if (!isMyTurn || !selectedCard) return;
    // Find options containing this tableCard; if unique option, play immediately
    const matchingOptions = validCaptures.filter((opt) =>
      opt.some((c) => c.id === tableCard.id)
    );
    if (matchingOptions.length === 1) {
      onPlayCard(
        activeSeat,
        selectedCard.id,
        matchingOptions[0].map((c) => c.id)
      );
      setSelectedCardId(null);
    }
  };

  // Arrange other players relative to activeSeat
  const relativePlayers = useMemo(() => {
    const count = gameState.players.length;
    const others: { seat: number; position: 'top' | 'left' | 'right' }[] = [];
    if (count === 2) {
      others.push({ seat: (activeSeat + 1) % 2, position: 'top' });
    } else {
      others.push({ seat: (activeSeat + 1) % 4, position: 'right' });
      others.push({ seat: (activeSeat + 2) % 4, position: 'top' });
      others.push({ seat: (activeSeat + 3) % 4, position: 'left' });
    }
    return others;
  }, [gameState.players.length, activeSeat]);

  const canControlProgression = !gameState.mode.endsWith('online') || isOnlineHost;

  const renderOpponentSeat = (seatIdx: number, pos: 'top' | 'left' | 'right') => {
    const p = gameState.players[seatIdx];
    const isTurn = gameState.currentTurn === seatIdx && gameState.phase === 'playing';
    return (
      <div
        key={seatIdx}
        className={`seat-box seat-box--${pos} ${isTurn ? 'is-active-turn' : ''}`}
      >
        <div className="seat-meta">
          <span className={`team-dot team-dot--${p.team}`} />
          <span className="seat-name">{p.name}</span>
          {p.isBot && <span className="bot-badge">BOT</span>}
        </div>
        <div className="seat-mini-hand">
          {p.hand.map((c) => (
            <PlayingCard key={c.id} faceDown size="xs" />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="game-arena">
      {/* Top Scoreboard HUD */}
      <header className="arena-hud">
        <button className="hud-icon-btn" onClick={() => { soundEngine.play('click'); onExitToLobby(); }} title={t.backToLobby}>
          <ArrowLeft size={18} />
          <span className="hide-xs">{t.backToLobby}</span>
        </button>

        <div className="scoreboard-pill">
          <div className="score-side score-side--a">
            <span className="score-label">{teamMode ? t.teamA : gameState.players[0].name}</span>
            <span className="score-num">{gameState.scores[0]}</span>
            <span className="score-meta">
              {gameState.teamPiles[0].captured.length}🃏 · {gameState.teamPiles[0].chkobas}★
            </span>
          </div>
          <div className="score-center">
            <span className="round-pill">
              {t.roundLabel} {gameState.roundNumber}
            </span>
            <span className="target-pill">/{gameState.targetScore}</span>
          </div>
          <div className="score-side score-side--b">
            <span className="score-label">{teamMode ? t.teamB : gameState.players[1].name}</span>
            <span className="score-num">{gameState.scores[1]}</span>
            <span className="score-meta">
              {gameState.teamPiles[1].captured.length}🃏 · {gameState.teamPiles[1].chkobas}★
            </span>
          </div>
        </div>

        <div className="hud-actions">
          {onSendReaction && (
            <div className="reaction-wrap">
              <button
                className="hud-icon-btn"
                onClick={() => setShowReactions((v) => !v)}
                title={t.quickChat}
              >
                <MessageCircle size={18} />
              </button>
              {showReactions && (
                <div className="reaction-popover">
                  {REACTION_CHIPS.map((txt) => (
                    <button
                      key={txt}
                      className="reaction-chip"
                      onClick={() => {
                        soundEngine.play('notify');
                        onSendReaction(txt);
                        setShowReactions(false);
                      }}
                    >
                      {txt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <button
            className="hud-icon-btn"
            onClick={() => onToggleMute()}
            title={muted ? t.soundMuted : t.soundOn}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </header>

      {/* Main Felt & Wood Table */}
      <div className="chkoba-table-frame">
        <div className="chkoba-table-felt">
          {/* Floating Celebrations & Reactions */}
          {bannerText && (
            <div className={`floating-banner floating-banner--${bannerText.type}`}>
              <Sparkles size={20} />
              <span>{bannerText.title}</span>
            </div>
          )}

          {reactionToast && (
            <div className="reaction-toast">
              <strong>{reactionToast.sender}:</strong> {reactionToast.text}
            </div>
          )}

          {/* Top / Side Opponents */}
          {relativePlayers.map((rp) => renderOpponentSeat(rp.seat, rp.position))}

          {/* Center Table Cards & Deck */}
          <div className="table-center-zone">
            <div className="deck-pile" title={`${t.deckRemaining}: ${gameState.deck.length}`}>
              {gameState.deck.length > 0 ? (
                <div className="deck-stack">
                  <PlayingCard faceDown size="sm" />
                  <span className="deck-count-badge">
                    <Layers size={12} /> {gameState.deck.length}
                  </span>
                </div>
              ) : (
                <div className="deck-empty-slot">0</div>
              )}
            </div>

            <div className="table-cards-grid">
              {gameState.table.length === 0 ? (
                <div className="table-empty-hint">{t.tableLabel} (0)</div>
              ) : (
                gameState.table.map((card) => (
                  <PlayingCard
                    key={card.id}
                    card={card}
                    size="md"
                    capturable={capturableCardIds.has(card.id)}
                    onClick={
                      capturableCardIds.has(card.id)
                        ? () => handleTableCardClick(card)
                        : undefined
                    }
                  />
                ))
              )}
            </div>
          </div>

          {/* Last Play Feed */}
          {gameState.lastAction && (
            <div className="last-action-pill">
              <span>
                <strong>{gameState.lastAction.playerName}</strong>:{' '}
                {gameState.lastAction.capturedCards.length > 0 ? '→ ' : '+ '}
                {gameState.lastAction.playedCard.value}
              </span>
              <SuitIcon suit={gameState.lastAction.playedCard.suit} size={14} />
              {gameState.lastAction.capturedCards.length > 0 && (
                <span className="captured-mini">
                  ({gameState.lastAction.capturedCards.map((c) => c.value).join('+')})
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action Helper Bar when a card is selected */}
      <div className="turn-action-bar">
        {isMyTurn ? (
          selectedCard ? (
            validCaptures.length === 0 ? (
              <div className="action-choices">
                <button
                  className="btn-primary btn-sm"
                  onClick={() => {
                    onPlayCard(activeSeat, selectedCard.id);
                    setSelectedCardId(null);
                  }}
                >
                  {t.dropCardBtn} ({selectedCard.value})
                </button>
              </div>
            ) : (
              <div className="action-choices">
                <span className="hint-label">{t.selectCaptureHint}</span>
                {validCaptures.map((opt, idx) => (
                  <button
                    key={idx}
                    className="btn-gold btn-sm"
                    onClick={() => {
                      onPlayCard(
                        activeSeat,
                        selectedCard.id,
                        opt.map((c) => c.id)
                      );
                      setSelectedCardId(null);
                    }}
                  >
                    {t.captureComboBtn}: {opt.map((c) => c.value).join(' + ')}
                  </button>
                ))}
              </div>
            )
          ) : (
            <div className="turn-status turn-status--mine">{t.yourTurn}</div>
          )
        ) : (
          <div className="turn-status">
            {t.waitingTurn}{' '}
            <strong>{gameState.players[gameState.currentTurn]?.name}</strong>
          </div>
        )}
      </div>

      {/* Player Hand at Bottom */}
      <div className={`player-hand-dock ${isMyTurn ? 'is-my-turn' : ''}`}>
        <div className="my-seat-label">
          <span className={`team-dot team-dot--${myPlayer?.team ?? 0}`} />
          <span>{myPlayer?.name}</span>
        </div>
        <div className="hand-cards-row">
          {myPlayer?.hand.map((card) => (
            <PlayingCard
              key={card.id}
              card={card}
              size="lg"
              selected={selectedCardId === card.id}
              disabled={!isMyTurn}
              onClick={() => handleCardClick(card)}
            />
          ))}
        </div>
      </div>

      {/* Local Pass-and-Play Privacy Veil */}
      {gameState.passDeviceToPlayer !== null && gameState.phase === 'playing' && (
        <div className="modal-backdrop">
          <div className="modal-card modal-card--compact">
            <h2>{t.passDeviceTitle}</h2>
            <p>{t.passDeviceDesc}</p>
            <div className="pass-player-badge">
              <span
                className={`team-dot team-dot--${
                  gameState.players[gameState.passDeviceToPlayer].team
                }`}
              />
              <span>{gameState.players[gameState.passDeviceToPlayer].name}</span>
            </div>
            <button
              className="btn-gold"
              onClick={() => {
                soundEngine.play('deal');
                onDismissPassVeil();
              }}
            >
              {t.readyToPlay}
            </button>
          </div>
        </div>
      )}

      {/* Round / Match End Summary Modal */}
      {(gameState.phase === 'round_end' || gameState.phase === 'match_end') &&
        gameState.lastRoundBreakdown && (
          <div className="modal-backdrop">
            <div className="modal-card">
              <div className="modal-header-icon">
                <Trophy size={32} />
              </div>
              <h2>
                {gameState.phase === 'match_end'
                  ? t.matchWinnerTitle
                  : `${t.roundSummaryTitle} #${gameState.lastRoundBreakdown.roundNumber}`}
              </h2>

              {gameState.phase === 'match_end' && gameState.winnerTeam !== null && (
                <div className="winner-callout">
                  🏆{' '}
                  {teamMode
                    ? gameState.winnerTeam === 0
                      ? t.teamA
                      : t.teamB
                    : gameState.players[gameState.winnerTeam].name}{' '}
                  ({gameState.scores[0]} - {gameState.scores[1]})
                </div>
              )}

              <table className="breakdown-table">
                <thead>
                  <tr>
                    <th />
                    <th>{teamMode ? t.teamA : gameState.players[0].name}</th>
                    <th>{teamMode ? t.teamB : gameState.players[1].name}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{t.carta}</td>
                    <td>
                      {gameState.lastRoundBreakdown.counts[0].cards}{' '}
                      {gameState.lastRoundBreakdown.cartaWinner === 0 ? '✓ +1' : ''}
                    </td>
                    <td>
                      {gameState.lastRoundBreakdown.counts[1].cards}{' '}
                      {gameState.lastRoundBreakdown.cartaWinner === 1 ? '✓ +1' : ''}
                    </td>
                  </tr>
                  <tr>
                    <td>{t.dinari}</td>
                    <td>
                      {gameState.lastRoundBreakdown.counts[0].dinari}{' '}
                      {gameState.lastRoundBreakdown.dinariWinner === 0 ? '✓ +1' : ''}
                    </td>
                    <td>
                      {gameState.lastRoundBreakdown.counts[1].dinari}{' '}
                      {gameState.lastRoundBreakdown.dinariWinner === 1 ? '✓ +1' : ''}
                    </td>
                  </tr>
                  <tr>
                    <td>{t.hayya}</td>
                    <td>{gameState.lastRoundBreakdown.hayyaWinner === 0 ? '★ +1' : '—'}</td>
                    <td>{gameState.lastRoundBreakdown.hayyaWinner === 1 ? '★ +1' : '—'}</td>
                  </tr>
                  <tr>
                    <td>{t.bermila}</td>
                    <td>
                      {gameState.lastRoundBreakdown.counts[0].sevens}×7 /{' '}
                      {gameState.lastRoundBreakdown.counts[0].sixes}×6{' '}
                      {gameState.lastRoundBreakdown.bermilaWinner === 0 ? '✓ +1' : ''}
                    </td>
                    <td>
                      {gameState.lastRoundBreakdown.counts[1].sevens}×7 /{' '}
                      {gameState.lastRoundBreakdown.counts[1].sixes}×6{' '}
                      {gameState.lastRoundBreakdown.bermilaWinner === 1 ? '✓ +1' : ''}
                    </td>
                  </tr>
                  <tr>
                    <td>{t.chkobas}</td>
                    <td>+{gameState.lastRoundBreakdown.counts[0].chkobas}</td>
                    <td>+{gameState.lastRoundBreakdown.counts[1].chkobas}</td>
                  </tr>
                  <tr className="breakdown-total">
                    <td>{t.totalRoundPts}</td>
                    <td>
                      +{gameState.lastRoundBreakdown.counts[0].roundPoints} ({gameState.scores[0]})
                    </td>
                    <td>
                      +{gameState.lastRoundBreakdown.counts[1].roundPoints} ({gameState.scores[1]})
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="modal-actions">
                {gameState.phase === 'round_end' && canControlProgression && (
                  <button
                    className="btn-gold"
                    onClick={() => {
                      soundEngine.play('shuffle');
                      onNextRound();
                    }}
                  >
                    {t.nextRound}
                  </button>
                )}
                {gameState.phase === 'match_end' && canControlProgression && (
                  <button
                    className="btn-gold"
                    onClick={() => {
                      soundEngine.play('shuffle');
                      onPlayAgain();
                    }}
                  >
                    {t.playAgain}
                  </button>
                )}
                <button
                  className="btn-secondary"
                  onClick={() => {
                    soundEngine.play('click');
                    onExitToLobby();
                  }}
                >
                  {t.backToLobby}
                </button>
              </div>
            </div>
          </div>
        )}
    </div>
  );
};
