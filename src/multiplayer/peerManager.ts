import Peer, { DataConnection } from 'peerjs';
import { AIDifficulty, GameMode, GameState } from '../engine/types';

export interface OnlineSeat {
  seatIndex: number;
  name: string;
  peerId: string | null; // null => empty or Bot
  isHost: boolean;
}

export type PeerMessage =
  | { type: 'LOBBY_UPDATE'; seats: OnlineSeat[]; mode: '1v1-online' | '2v2-online'; targetScore: 11 | 21 }
  | { type: 'ASSIGN_SEAT'; seatIndex: number }
  | { type: 'STATE_SYNC'; state: GameState }
  | { type: 'PLAY_CARD'; playerId: number; cardId: string; captureIds?: string[] }
  | { type: 'NEXT_ROUND' }
  | { type: 'REACTION'; senderName: string; text: string }
  | { type: 'ERROR'; message: string };

const PEER_PREFIX = 'chkoba-cafe-room-';

export function normalizeRoomCode(input: string): string {
  return input.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function generateRoomCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export class PeerRoomManager {
  private peer: Peer | null = null;
  private connections = new Map<string, DataConnection>();
  private hostConn: DataConnection | null = null;
  private isHost = false;
  private roomCode = '';

  public onStatusChange?: (status: 'idle' | 'connecting' | 'connected' | 'error', detail?: string) => void;
  public onMessage?: (msg: PeerMessage, fromPeerId: string) => void;
  public onPeerDisconnected?: (peerId: string) => void;

  public getRoomCode(): string {
    return this.roomCode;
  }

  public getIsHost(): boolean {
    return this.isHost;
  }

  public createRoom(code: string): Promise<string> {
    this.destroy();
    this.isHost = true;
    this.roomCode = normalizeRoomCode(code);
    const fullId = `${PEER_PREFIX}${this.roomCode}`;
    this.onStatusChange?.('connecting');

    return new Promise((resolve, reject) => {
      const peer = new Peer(fullId, {
        debug: 0,
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        },
      });
      this.peer = peer;

      peer.on('open', (id) => {
        this.onStatusChange?.('connected', id);
        resolve(this.roomCode);
      });

      peer.on('connection', (conn) => {
        this.connections.set(conn.peer, conn);
        conn.on('data', (data) => {
          this.onMessage?.(data as PeerMessage, conn.peer);
        });
        conn.on('close', () => {
          this.connections.delete(conn.peer);
          this.onPeerDisconnected?.(conn.peer);
        });
      });

      peer.on('error', (err) => {
        this.onStatusChange?.('error', err.message || 'Peer error');
        reject(err);
      });
    });
  }

  public joinRoom(code: string, nickname: string): Promise<void> {
    this.destroy();
    this.isHost = false;
    this.roomCode = normalizeRoomCode(code);
    const hostPeerId = `${PEER_PREFIX}${this.roomCode}`;
    this.onStatusChange?.('connecting');

    return new Promise((resolve, reject) => {
      const peer = new Peer({
        debug: 0,
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        },
      });
      this.peer = peer;

      peer.on('open', () => {
        const conn = peer.connect(hostPeerId, { metadata: { nickname } });
        this.hostConn = conn;

        conn.on('open', () => {
          this.onStatusChange?.('connected');
          conn.send({ type: 'REACTION', senderName: nickname, text: '__JOIN__' } satisfies PeerMessage);
          resolve();
        });

        conn.on('data', (data) => {
          this.onMessage?.(data as PeerMessage, hostPeerId);
        });

        conn.on('close', () => {
          this.onStatusChange?.('error', 'Host disconnected');
          this.onPeerDisconnected?.(hostPeerId);
        });

        conn.on('error', (err) => {
          this.onStatusChange?.('error', err.message || 'Connection failed');
          reject(err);
        });
      });

      peer.on('error', (err) => {
        this.onStatusChange?.('error', err.message || 'Could not reach room');
        reject(err);
      });
    });
  }

  public broadcast(msg: PeerMessage) {
    if (!this.isHost) return;
    for (const conn of this.connections.values()) {
      if (conn.open) {
        conn.send(msg);
      }
    }
  }

  public sendToPeer(peerId: string, msg: PeerMessage) {
    const conn = this.connections.get(peerId);
    if (conn && conn.open) {
      conn.send(msg);
    }
  }

  public sendToHost(msg: PeerMessage) {
    if (this.hostConn && this.hostConn.open) {
      this.hostConn.send(msg);
    }
  }

  public destroy() {
    for (const conn of this.connections.values()) {
      try {
        conn.close();
      } catch {
        // ignore
      }
    }
    this.connections.clear();
    if (this.hostConn) {
      try {
        this.hostConn.close();
      } catch {
        // ignore
      }
      this.hostConn = null;
    }
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // ignore
      }
      this.peer = null;
    }
    this.roomCode = '';
  }
}

export type OnlineSetupConfig = {
  mode: Extract<GameMode, '1v1-online' | '2v2-online'>;
  difficulty: AIDifficulty;
  targetScore: 11 | 21;
};
