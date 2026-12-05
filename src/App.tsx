import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bot,
  Users,
  Wifi,
  Download,
  BookOpen,
  Gamepad2,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Sparkles,
  Play,
  Globe,
} from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import { DownloadCenter } from './components/DownloadCenter';
import { GameTable } from './components/GameTable';
import { PlayingCard } from './components/PlayingCard';
import { RulesView } from './components/RulesView';
import { chooseAIMove } from './engine/ai';
import { createInitialGameState, playCardMove, startNewRound } from './engine/chkoba';
import { AIDifficulty, GameMode, GameState } from './engine/types';
import { Language, TRANSLATIONS } from './i18n/translations';
import {
  generateRoomCode,
  normalizeRoomCode,
  OnlineSeat,
  PeerMessage,
  PeerRoomManager,
} from './multiplayer/peerManager';

type TabView = 'play' | 'download' | 'rules';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [tab, setTab] = useState<TabView>('play');
  const [muted, setMuted] = useState<boolean>(soundEngine.isMuted());
  const [volume, setVolume] = useState<number>(soundEngine.getVolume());

  // Match setup state
  const [selectedCategory, setSelectedCategory] = useState<
    '1v1-bot' | '2v2-bot' | 'local' | 'online'
  >('1v1-bot');
  const [localSubMode, setLocalSubMode] = useState<'1v1-local' | '2v2-local'>('1v1-local');
  const [onlineSubMode, setOnlineSubMode] = useState<'1v1-online' | '2v2-online'>('1v1-online');
  const [difficulty, setDifficulty] = useState<AIDifficulty>('medium');
  const [targetScore, setTargetScore] = useState<11 | 21>(11);

  // Active match state
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [mySeatIndex, setMySeatIndex] = useState<number>(0);

  // Online room state
  const peerRef = useRef<PeerRoomManager | null>(null);
  const [nickname, setNickname] = useState<string>('Player');
  const [joinCodeInput, setJoinCodeInput] = useState<string>('');
  const [roomCode, setRoomCode] = useState<string>('');
  const [onlineRole, setOnlineRole] = useState<'none' | 'host' | 'guest'>('none');
  const [onlineStatus, setOnlineStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [onlineError, setOnlineError] = useState<string>('');
  const [seats, setSeats] = useState<OnlineSeat[]>([]);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [reactionToast, setReactionToast] = useState<{ sender: string; text: string } | null>(null);

  // PWA install prompt
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [t.dir, lang]);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const res = await deferredPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setDeferredPrompt(null);
      setIsStandalone(true);
    }
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) soundEngine.play('click');
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    soundEngine.setVolume(val);
    if (val > 0 && muted) {
      setMuted(false);
      soundEngine.setMuted(false);
    }
  };

  const showToast = useCallback((sender: string, text: string) => {
    setReactionToast({ sender, text });
    soundEngine.play('notify');
    setTimeout(() => setReactionToast(null), 2600);
  }, []);

  // Keep a ref to latest gameState & seats for Peer callbacks
  const gameStateRef = useRef<GameState | null>(null);
  gameStateRef.current = gameState;
  const seatsRef = useRef<OnlineSeat[]>([]);
  seatsRef.current = seats;

  const cleanupPeer = useCallback(() => {
    peerRef.current?.destroy();
    peerRef.current = null;
    setOnlineRole('none');
    setOnlineStatus('idle');
    setRoomCode('');
    setSeats([]);
    setOnlineError('');
  }, []);

  useEffect(() => {
    return () => {
      peerRef.current?.destroy();
    };
  }, []);

  const startOfflineOrLocalMatch = () => {
    soundEngine.play('shuffle');
    let mode: GameMode = '1v1-bot';
    if (selectedCategory === '1v1-bot') mode = '1v1-bot';
    else if (selectedCategory === '2v2-bot') mode = '2v2-bot';
    else if (selectedCategory === 'local') mode = localSubMode;

    const initial = createInitialGameState({
      mode,
      difficulty,
      targetScore,
    });
    setMySeatIndex(0);
    setGameState(initial);
  };

  const handleCreateOnlineRoom = async () => {
    cleanupPeer();
    soundEngine.play('click');
    const code = generateRoomCode();
    const mgr = new PeerRoomManager();
    peerRef.current = mgr;

    const seatCount = onlineSubMode === '2v2-online' ? 4 : 2;
    const initialSeats: OnlineSeat[] = Array.from({ length: seatCount }, (_, idx) => ({
      seatIndex: idx,
      name: idx === 0 ? nickname || 'Host' : `Empty Seat ${idx + 1}`,
      peerId: idx === 0 ? 'HOST' : null,
      isHost: idx === 0,
    }));

    setSeats(initialSeats);
    setOnlineRole('host');
    setRoomCode(code);
    setMySeatIndex(0);

    mgr.onStatusChange = (st, detail) => {
      setOnlineStatus(st);
      if (st === 'error' && detail) setOnlineError(detail);
    };

    mgr.onMessage = (msg: PeerMessage, fromPeerId: string) => {
      if (msg.type === 'REACTION') {
        if (msg.text === '__JOIN__') {
          const currentSeats = [...seatsRef.current];
          const openIdx = currentSeats.findIndex((s) => s.peerId === null);
          if (openIdx === -1) {
            mgr.sendToPeer(fromPeerId, { type: 'ERROR', message: 'Room is full!' });
            return;
          }
          currentSeats[openIdx] = {
            seatIndex: openIdx,
            name: msg.senderName || `Player ${openIdx + 1}`,
            peerId: fromPeerId,
            isHost: false,
          };
          setSeats(currentSeats);
          mgr.sendToPeer(fromPeerId, { type: 'ASSIGN_SEAT', seatIndex: openIdx });
          mgr.broadcast({
            type: 'LOBBY_UPDATE',
            seats: currentSeats,
            mode: onlineSubMode,
            targetScore,
          });
          soundEngine.play('notify');
          if (gameStateRef.current) {
            mgr.sendToPeer(fromPeerId, { type: 'STATE_SYNC', state: gameStateRef.current });
          }
        } else {
          showToast(msg.senderName, msg.text);
          mgr.broadcast(msg);
        }
      } else if (msg.type === 'PLAY_CARD' && gameStateRef.current) {
        const next = playCardMove(
          gameStateRef.current,
          msg.playerId,
          msg.cardId,
          msg.captureIds
        );
        setGameState(next);
        mgr.broadcast({ type: 'STATE_SYNC', state: next });
      }
    };

    mgr.onPeerDisconnected = (peerId: string) => {
      const updated = seatsRef.current.map((s) =>
        s.peerId === peerId
          ? { ...s, peerId: null, name: `Empty Seat ${s.seatIndex + 1}` }
          : s
      );
      setSeats(updated);
      mgr.broadcast({
        type: 'LOBBY_UPDATE',
        seats: updated,
        mode: onlineSubMode,
        targetScore,
      });
    };

    try {
      await mgr.createRoom(code);
    } catch {
      setOnlineStatus('error');
      setOnlineError('Could not open online room. Check internet connection.');
    }
  };

  const handleJoinOnlineRoom = async () => {
    const normalized = normalizeRoomCode(joinCodeInput);
    if (!normalized) return;
    cleanupPeer();
    soundEngine.play('click');

    const mgr = new PeerRoomManager();
    peerRef.current = mgr;
    setOnlineRole('guest');
    setRoomCode(normalized);

    mgr.onStatusChange = (st, detail) => {
      setOnlineStatus(st);
      if (st === 'error' && detail) setOnlineError(detail);
    };

    mgr.onMessage = (msg: PeerMessage) => {
      if (msg.type === 'ASSIGN_SEAT') {
        setMySeatIndex(msg.seatIndex);
      } else if (msg.type === 'LOBBY_UPDATE') {
        setSeats(msg.seats);
        setOnlineSubMode(msg.mode);
        setTargetScore(msg.targetScore);
      } else if (msg.type === 'STATE_SYNC') {
        setGameState(msg.state);
      } else if (msg.type === 'REACTION') {
        showToast(msg.senderName, msg.text);
      } else if (msg.type === 'ERROR') {
        setOnlineError(msg.message);
      }
    };

    try {
      await mgr.joinRoom(normalized, nickname || 'Guest');
    } catch {
      setOnlineStatus('error');
      setOnlineError('Could not connect to room code. Verify code with Host.');
    }
  };

  const handleStartOnlineMatch = () => {
    if (onlineRole !== 'host' || !peerRef.current) return;
    soundEngine.play('shuffle');

    const playerNames = seats.map((s) =>
      s.peerId ? s.name : `Bot ${s.seatIndex + 1}`
    );
    const created = createInitialGameState({
      mode: onlineSubMode,
      difficulty,
      targetScore,
      playerNames,
    });

    // Mark unoccupied seats as Bots so AI plays for empty seats
    created.players = created.players.map((p, idx) => ({
      ...p,
      isBot: seats[idx]?.peerId === null,
      peerId: seats[idx]?.peerId ?? undefined,
    }));

    setGameState(created);
    peerRef.current.broadcast({ type: 'STATE_SYNC', state: created });
  };

  const handlePlayCard = useCallback(
    (playerId: number, cardId: string, captureIds?: string[]) => {
      if (!gameState) return;

      if (gameState.mode.endsWith('online') && onlineRole === 'guest') {
        peerRef.current?.sendToHost({
          type: 'PLAY_CARD',
          playerId,
          cardId,
          captureIds,
        });
        return;
      }

      const next = playCardMove(gameState, playerId, cardId, captureIds);
      setGameState(next);

      if (gameState.mode.endsWith('online') && onlineRole === 'host') {
        peerRef.current?.broadcast({ type: 'STATE_SYNC', state: next });
      }
    },
    [gameState, onlineRole]
  );

  // Bot turn runner (Host / Offline only)
  useEffect(() => {
    if (!gameState || gameState.phase !== 'playing') return;
    if (gameState.passDeviceToPlayer !== null) return;
    if (gameState.mode.endsWith('online') && onlineRole === 'guest') return;

    const currentPlayer = gameState.players[gameState.currentTurn];
    if (!currentPlayer || !currentPlayer.isBot) return;

    const timer = setTimeout(() => {
      const move = chooseAIMove(gameState, currentPlayer.id);
      const next = playCardMove(gameState, currentPlayer.id, move.cardId, move.captureIds);
      setGameState(next);
      if (gameState.mode.endsWith('online') && onlineRole === 'host') {
        peerRef.current?.broadcast({ type: 'STATE_SYNC', state: next });
      }
    }, 780);

    return () => clearTimeout(timer);
  }, [gameState, onlineRole]);

  const handleNextRound = () => {
    if (!gameState) return;
    const next = startNewRound(gameState, false);
    setGameState(next);
    if (gameState.mode.endsWith('online') && onlineRole === 'host') {
      peerRef.current?.broadcast({ type: 'STATE_SYNC', state: next });
    }
  };

  const handlePlayAgain = () => {
    if (!gameState) return;
    const fresh = createInitialGameState({
      mode: gameState.mode,
      difficulty: gameState.difficulty,
      targetScore: gameState.targetScore,
      playerNames: gameState.players.map((p) => p.name),
    });
    fresh.players = fresh.players.map((p, idx) => ({
      ...p,
      isBot: gameState.players[idx]?.isBot ?? p.isBot,
    }));
    setGameState(fresh);
    if (gameState.mode.endsWith('online') && onlineRole === 'host') {
      peerRef.current?.broadcast({ type: 'STATE_SYNC', state: fresh });
    }
  };

  const handleSendReaction = (text: string) => {
    const sender = gameState?.players[mySeatIndex]?.name || nickname || 'Player';
    showToast(sender, text);
    if (onlineRole === 'host') {
      peerRef.current?.broadcast({ type: 'REACTION', senderName: sender, text });
    } else if (onlineRole === 'guest') {
      peerRef.current?.sendToHost({ type: 'REACTION', senderName: sender, text });
    }
  };

  // Active Match Screen
  if (gameState) {
    return (
      <div className="app-shell app-shell--in-game">
        <GameTable
          gameState={gameState}
          mySeatIndex={mySeatIndex}
          isOnlineHost={onlineRole !== 'guest'}
          t={t}
          muted={muted}
          onToggleMute={handleToggleMute}
          onPlayCard={handlePlayCard}
          onDismissPassVeil={() =>
            setGameState((prev) => (prev ? { ...prev, passDeviceToPlayer: null } : null))
          }
          onNextRound={handleNextRound}
          onPlayAgain={handlePlayAgain}
          onExitToLobby={() => {
            setGameState(null);
            cleanupPeer();
          }}
          onSendReaction={handleSendReaction}
          reactionToast={reactionToast}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      {/* Top Navigation */}
      <header className="site-header">
        <div className="brand-lockup" onClick={() => setTab('play')} role="button" tabIndex={0}>
          <div className="brand-emblem">7★</div>
          <div>
            <div className="brand-title">{t.brand}</div>
            <div className="brand-sub">{t.tagline}</div>
          </div>
        </div>

        <nav className="main-nav">
          <button
            className={`nav-pill ${tab === 'play' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.play('click');
              setTab('play');
            }}
          >
            <Gamepad2 size={16} />
            <span>{t.navPlay}</span>
          </button>
          <button
            className={`nav-pill ${tab === 'download' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.play('click');
              setTab('download');
            }}
          >
            <Download size={16} />
            <span>{t.navDownload}</span>
          </button>
          <button
            className={`nav-pill ${tab === 'rules' ? 'is-active' : ''}`}
            onClick={() => {
              soundEngine.play('click');
              setTab('rules');
            }}
          >
            <BookOpen size={16} />
            <span>{t.navRules}</span>
          </button>
        </nav>

        <div className="header-controls">
          <div className="lang-switcher" title="Language">
            <Globe size={15} />
            {(['en', 'fr', 'ar'] as Language[]).map((code) => (
              <button
                key={code}
                className={`lang-btn ${lang === code ? 'is-active' : ''}`}
                onClick={() => {
                  soundEngine.play('click');
                  setLang(code);
                }}
              >
                {code === 'ar' ? 'TN/AR' : code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            className="icon-toggle-btn"
            onClick={handleToggleMute}
            title={muted ? t.soundMuted : t.soundOn}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </header>

      <main className="site-main">
        {tab === 'play' && (
          <>
            {/* Hero Banner */}
            <section className="hero-banner">
              <div className="hero-text">
                <span className="eyebrow-pill">
                  <Sparkles size={14} /> Tunisien · 1v1 · 2v2 · Online & Offline
                </span>
                <h1>{t.heroTitle}</h1>
                <p>{t.heroSubtitle}</p>
                <div className="hero-cta-row">
                  <button
                    className="btn-gold"
                    onClick={() => {
                      soundEngine.play('click');
                      document.getElementById('lobby-panel')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <Play size={18} />
                    <span>{t.playNow}</span>
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      soundEngine.play('click');
                      setTab('download');
                    }}
                  >
                    <Download size={18} />
                    <span>{t.downloadApp}</span>
                  </button>
                </div>
              </div>

              <div className="hero-cards-fan" aria-hidden="true">
                <div className="fan-card fan-card--1">
                  <PlayingCard card={{ id: 'kopa-10', suit: 'kopa', value: 10 }} size="md" />
                </div>
                <div className="fan-card fan-card--2">
                  <PlayingCard card={{ id: 'dinari-7', suit: 'dinari', value: 7 }} size="md" />
                </div>
                <div className="fan-card fan-card--3">
                  <PlayingCard card={{ id: 'spada-1', suit: 'spada', value: 1 }} size="md" />
                </div>
              </div>
            </section>

            {/* Mode Selection & Match Setup */}
            <section id="lobby-panel" className="lobby-section">
              <div className="mode-cards-grid">
                <button
                  className={`mode-tile ${selectedCategory === '1v1-bot' ? 'is-selected' : ''}`}
                  onClick={() => {
                    soundEngine.play('select');
                    setSelectedCategory('1v1-bot');
                  }}
                >
                  <Bot size={26} />
                  <h3>{t.mode1v1Bot}</h3>
                  <p>{t.mode1v1BotDesc}</p>
                </button>

                <button
                  className={`mode-tile ${selectedCategory === '2v2-bot' ? 'is-selected' : ''}`}
                  onClick={() => {
                    soundEngine.play('select');
                    setSelectedCategory('2v2-bot');
                  }}
                >
                  <Users size={26} />
                  <h3>{t.mode2v2Bot}</h3>
                  <p>{t.mode2v2BotDesc}</p>
                </button>

                <button
                  className={`mode-tile ${selectedCategory === 'local' ? 'is-selected' : ''}`}
                  onClick={() => {
                    soundEngine.play('select');
                    setSelectedCategory('local');
                  }}
                >
                  <Gamepad2 size={26} />
                  <h3>{t.modeLocal}</h3>
                  <p>{t.modeLocalDesc}</p>
                </button>

                <button
                  className={`mode-tile ${selectedCategory === 'online' ? 'is-selected' : ''}`}
                  onClick={() => {
                    soundEngine.play('select');
                    setSelectedCategory('online');
                  }}
                >
                  <Wifi size={26} />
                  <h3>{t.modeOnline}</h3>
                  <p>{t.modeOnlineDesc}</p>
                </button>
              </div>

              {/* Match Options Box */}
              <div className="setup-panel">
                <div className="setup-row">
                  {/* Target Score */}
                  <div className="setup-group">
                    <label>{t.targetScore}</label>
                    <div className="segmented-control">
                      {([11, 21] as const).map((pts) => (
                        <button
                          key={pts}
                          className={targetScore === pts ? 'is-active' : ''}
                          onClick={() => {
                            soundEngine.play('click');
                            setTargetScore(pts);
                          }}
                        >
                          {pts} {t.points}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* AI Difficulty for bot modes */}
                  {(selectedCategory === '1v1-bot' ||
                    selectedCategory === '2v2-bot' ||
                    selectedCategory === 'online') && (
                    <div className="setup-group">
                      <label>{t.difficulty}</label>
                      <div className="segmented-control">
                        {(['easy', 'medium', 'hard'] as AIDifficulty[]).map((lvl) => (
                          <button
                            key={lvl}
                            className={difficulty === lvl ? 'is-active' : ''}
                            onClick={() => {
                              soundEngine.play('click');
                              setDifficulty(lvl);
                            }}
                          >
                            {t[lvl]}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 1v1 or 2v2 toggle for Local */}
                  {selectedCategory === 'local' && (
                    <div className="setup-group">
                      <label>{t.modeLocal}</label>
                      <div className="segmented-control">
                        <button
                          className={localSubMode === '1v1-local' ? 'is-active' : ''}
                          onClick={() => {
                            soundEngine.play('click');
                            setLocalSubMode('1v1-local');
                          }}
                        >
                          {t.players1v1}
                        </button>
                        <button
                          className={localSubMode === '2v2-local' ? 'is-active' : ''}
                          onClick={() => {
                            soundEngine.play('click');
                            setLocalSubMode('2v2-local');
                          }}
                        >
                          {t.teams2v2}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Sound FX Quick Control */}
                  <div className="setup-group">
                    <label>{t.soundSettings}</label>
                    <div className="sound-slider-row">
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={muted ? 0 : volume}
                        onChange={(e) => handleVolumeChange(Number(e.target.value))}
                      />
                      <button
                        className="btn-outline-sm"
                        onClick={() => soundEngine.play('chkoba')}
                      >
                        {t.testSound}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Offline / Bot / Local Start CTA */}
                {selectedCategory !== 'online' ? (
                  <div className="start-cta-wrap">
                    <button className="btn-gold btn-lg" onClick={startOfflineOrLocalMatch}>
                      <Play size={20} />
                      <span>{t.startMatch}</span>
                    </button>
                  </div>
                ) : (
                  /* Online Room Panel */
                  <div className="online-lobby-box">
                    <h3>{t.onlineTitle}</h3>

                    {onlineRole === 'none' ? (
                      <div className="online-entry-grid">
                        <div className="online-col">
                          <label>{t.yourName}</label>
                          <input
                            type="text"
                            className="text-input"
                            value={nickname}
                            maxLength={16}
                            onChange={(e) => setNickname(e.target.value)}
                          />
                          <div className="segmented-control" style={{ marginTop: 10 }}>
                            <button
                              className={onlineSubMode === '1v1-online' ? 'is-active' : ''}
                              onClick={() => setOnlineSubMode('1v1-online')}
                            >
                              {t.players1v1}
                            </button>
                            <button
                              className={onlineSubMode === '2v2-online' ? 'is-active' : ''}
                              onClick={() => setOnlineSubMode('2v2-online')}
                            >
                              {t.teams2v2}
                            </button>
                          </div>
                          <button
                            className="btn-gold"
                            style={{ marginTop: 12 }}
                            onClick={handleCreateOnlineRoom}
                          >
                            {t.createRoom}
                          </button>
                        </div>

                        <div className="online-divider">OR</div>

                        <div className="online-col">
                          <label>{t.roomCodePlaceholder}</label>
                          <input
                            type="text"
                            className="text-input"
                            placeholder="4829"
                            value={joinCodeInput}
                            maxLength={8}
                            onChange={(e) => setJoinCodeInput(e.target.value)}
                          />
                          <button
                            className="btn-primary"
                            style={{ marginTop: 12 }}
                            onClick={handleJoinOnlineRoom}
                          >
                            {t.joinRoom}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="online-room-active">
                        <div className="room-header-bar">
                          <div className="room-code-display">
                            <span>CODE:</span>
                            <strong>{roomCode}</strong>
                            <button
                              className="btn-outline-sm"
                              onClick={() => {
                                navigator.clipboard?.writeText(roomCode);
                                setCopiedCode(true);
                                setTimeout(() => setCopiedCode(false), 1500);
                              }}
                            >
                              {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                              <span>{copiedCode ? t.copied : t.copyCode}</span>
                            </button>
                          </div>
                          <span className={`status-badge status-badge--${onlineStatus}`}>
                            {onlineStatus === 'connected' ? t.connected : t.connecting}
                          </span>
                        </div>

                        {onlineError && <div className="error-banner">{onlineError}</div>}

                        <div className="seats-grid">
                          {seats.map((s) => (
                            <div
                              key={s.seatIndex}
                              className={`seat-pill ${s.peerId ? 'is-occupied' : ''}`}
                            >
                              <span className={`team-dot team-dot--${s.seatIndex % 2}`} />
                              <span>{s.name}</span>
                              {s.isHost && <span className="bot-badge">HOST</span>}
                            </div>
                          ))}
                        </div>

                        <p className="hint-small">{t.fillWithBots}</p>

                        <div className="modal-actions">
                          {onlineRole === 'host' && (
                            <button className="btn-gold" onClick={handleStartOnlineMatch}>
                              {t.startOnlineMatch}
                            </button>
                          )}
                          <button
                            className="btn-secondary"
                            onClick={() => {
                              soundEngine.play('click');
                              cleanupPeer();
                            }}
                          >
                            {t.leaveRoom}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {tab === 'download' && (
          <DownloadCenter
            t={t}
            canInstallPwa={Boolean(deferredPrompt)}
            isStandalone={isStandalone}
            onInstallPwa={handleInstallPwa}
          />
        )}

        {tab === 'rules' && <RulesView t={t} />}
      </main>

      <footer className="site-footer">
        <span>Chkoba Café · Open Source on GitHub</span>
        <a
          href="https://github.com/ilray03/chkobagame"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/ilray03/chkobagame
        </a>
      </footer>
    </div>
  );
}

export default App;
