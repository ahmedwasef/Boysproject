import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { addRings } from '../store/gameState';

const opponentTeams = [
  { name: 'Les Algorithmes FC', strength: 72 },
  { name: 'Techno United', strength: 65 },
  { name: 'Pixel Rangers', strength: 60 },
  { name: 'Code Warriors', strength: 55 },
  { name: 'Data Hunters', strength: 68 },
  { name: 'Binary Strikers', strength: 75 },
  { name: 'Logic Boys', strength: 58 },
  { name: 'Matrix Eleven', strength: 70 },
];

interface Player {
  id: keyof typeof defaultForm;
  name: string;
  role: string;
  subject: string;
  icon: string;
  position: string;
}

const defaultForm = { algebro: 70, verbius: 70, technomax: 70, globalio: 70, coderunner: 70 };

const players: Player[] = [
  { id: 'coderunner', name: 'Coderunner', role: 'Attaquant', subject: 'Histoire', icon: '⚡', position: 'Avant' },
  { id: 'verbius', name: 'Verbius', role: 'Ailier', subject: 'Français', icon: '📝', position: 'Milieu D' },
  { id: 'algebro', name: 'Algebro', role: 'Milieu', subject: 'Maths', icon: '🧮', position: 'Milieu C' },
  { id: 'technomax', name: 'Technomax', role: 'Défenseur', subject: 'Sciences', icon: '⚗️', position: 'Arrière G' },
  { id: 'globalio', name: 'Globalio', role: 'Gardien', subject: 'Géographie', icon: '🌍', position: 'Gardien' },
];

function getCondition(form: number): { icon: string; color: string; label: string } {
  if (form >= 70) return { icon: '🔥', color: 'var(--color-success)', label: 'En forme' };
  if (form >= 40) return { icon: '⚠️', color: 'var(--color-secondary)', label: 'Correct' };
  return { icon: '🔴', color: 'var(--color-danger)', label: 'Faible' };
}

function getTeamAvgForm(players: Record<string, number>): number {
  const vals = Object.values(players);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

function getMatchResult(teamForm: number, oppStrength: number): 'win' | 'draw' | 'loss' {
  const diff = teamForm - oppStrength;
  const rand = Math.random();
  if (diff >= 10) return rand < 0.7 ? 'win' : rand < 0.85 ? 'draw' : 'loss';
  if (diff >= 0) return rand < 0.45 ? 'win' : rand < 0.7 ? 'draw' : 'loss';
  if (diff >= -10) return rand < 0.25 ? 'win' : rand < 0.55 ? 'draw' : 'loss';
  return rand < 0.15 ? 'win' : rand < 0.35 ? 'draw' : 'loss';
}

export function Soccer() {
  const { state, setState, addNotification } = useContext(AppContext);
  const [matchPlayed, setMatchPlayed] = useState(false);
  const [matchResult, setMatchResult] = useState<{ result: 'win' | 'draw' | 'loss'; score: string; opponent: string } | null>(null);

  const today = new Date().toISOString().split('T')[0];
  const canPlay = state.lastMatchDate !== today;
  const avgForm = getTeamAvgForm(state.soccer.players);
  const weekOpponent = opponentTeams[new Date().getDate() % opponentTeams.length];

  function playMatch() {
    if (!canPlay) return;
    const result = getMatchResult(avgForm, weekOpponent.strength);
    let score = '';
    let rings = 10;
    let teamGoals = 0;
    let oppGoals = 0;

    if (result === 'win') {
      teamGoals = Math.floor(Math.random() * 3) + 1;
      oppGoals = Math.floor(Math.random() * teamGoals);
      rings = 30;
    } else if (result === 'draw') {
      teamGoals = Math.floor(Math.random() * 3);
      oppGoals = teamGoals;
      rings = 15;
    } else {
      oppGoals = Math.floor(Math.random() * 3) + 1;
      teamGoals = Math.floor(Math.random() * oppGoals);
      rings = 10;
    }
    score = `${teamGoals} - ${oppGoals}`;

    const newSoccer = {
      ...state.soccer,
      wins: result === 'win' ? state.soccer.wins + 1 : state.soccer.wins,
      losses: result === 'loss' ? state.soccer.losses + 1 : state.soccer.losses,
      draws: result === 'draw' ? state.soccer.draws + 1 : state.soccer.draws,
    };

    const newStandings = state.standingsData.map((team) => {
      if (team.name === state.soccer.teamName) {
        return {
          ...team,
          wins: newSoccer.wins,
          losses: newSoccer.losses,
          draws: newSoccer.draws,
          points: newSoccer.wins * 3 + newSoccer.draws,
        };
      }
      return team;
    });

    const newState = addRings({ ...state, soccer: newSoccer, lastMatchDate: today, standingsData: newStandings }, rings);
    setState(newState);
    setMatchResult({ result, score, opponent: weekOpponent.name });
    setMatchPlayed(true);
    addNotification(`+${rings} Rings 💍 — Match ${result === 'win' ? 'gagné' : result === 'draw' ? 'nul' : 'perdu'}!`, 'rings');
  }

  const resultEmoji = matchResult?.result === 'win' ? '🏆' : matchResult?.result === 'draw' ? '🤝' : '💪';
  const resultLabel = matchResult?.result === 'win' ? 'VICTOIRE!' : matchResult?.result === 'draw' ? 'MATCH NUL' : 'DÉFAITE';
  const resultColor = matchResult?.result === 'win' ? 'var(--color-success)' : matchResult?.result === 'draw' ? 'var(--color-secondary)' : 'var(--color-danger)';

  const sortedStandings = [...state.standingsData].sort((a, b) => b.points - a.points);

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      {/* Team header */}
      <div className="card-glow" style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '0.5rem' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '4px', background: state.soccer.colors[0] }} />
          <div style={{ width: '30px', height: '30px', borderRadius: '4px', background: state.soccer.colors[1] }} />
        </div>
        <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
          {state.soccer.teamName}
        </div>
        <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          "{state.soccer.slogan}"
        </div>
        <div style={{ color: 'var(--color-soccer)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          🏟️ {state.soccer.stadium}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: 'var(--color-success)', fontWeight: 900, fontSize: '1.2rem' }}>{state.soccer.wins}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Victoires</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: 'var(--color-secondary)', fontWeight: 900, fontSize: '1.2rem' }}>{state.soccer.draws}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Nuls</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: 'var(--color-danger)', fontWeight: 900, fontSize: '1.2rem' }}>{state.soccer.losses}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Défaites</div>
          </div>
        </div>
      </div>

      {/* Formation */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        ⚽ FORMATION
      </h3>
      <div style={{ background: 'rgba(0,204,68,0.05)', border: '1px solid rgba(0,204,68,0.2)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
          {players.map((player) => {
            const form = state.soccer.players[player.id];
            const cond = getCondition(form);
            return (
              <div
                key={player.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  background: 'var(--bg-card)', border: `1px solid ${cond.color}40`,
                  borderRadius: '8px', padding: '0.6rem 1rem', width: '100%', maxWidth: '400px',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{player.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{player.name}</span>
                    <span style={{ color: cond.color }}>{form}%</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>{player.role}</span>
                    <span>{player.subject}</span>
                  </div>
                  <div className="progress-bar" style={{ marginTop: '4px', height: '5px' }}>
                    <div className="progress-fill" style={{ width: `${form}%`, background: cond.color }} />
                  </div>
                </div>
                <span style={{ fontSize: '1rem' }}>{cond.icon}</span>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: '0.75rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          Forme moyenne de l'équipe: <span style={{ color: 'var(--color-success)', fontWeight: 700 }}>{avgForm}%</span>
        </div>
      </div>

      {/* Weekly Match */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        🏆 MATCH DE LA SEMAINE
      </h3>
      <div className="card" style={{ marginBottom: '1.25rem', border: '1px solid rgba(0,204,68,0.3)' }}>
        {!matchPlayed && !matchResult ? (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <div style={{ fontWeight: 700 }}>{state.soccer.teamName}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Forme: {avgForm}%</div>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-muted)' }}>VS</div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700 }}>{weekOpponent.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Force: {weekOpponent.strength}%</div>
              </div>
            </div>
            <div style={{ marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Prévision: {avgForm > weekOpponent.strength + 10 ? '🟢 Favori' : avgForm < weekOpponent.strength - 10 ? '🔴 Outsider' : '🟡 Match équilibré'}
            </div>
            {canPlay ? (
              <button className="btn-success" style={{ width: '100%' }} onClick={playMatch}>
                ⚽ Jouer le match
              </button>
            ) : (
              <div className="btn-disabled" style={{ width: '100%', textAlign: 'center', padding: '0.75rem' }}>
                ✅ Match joué aujourd'hui — Reviens demain!
              </div>
            )}
          </div>
        ) : matchResult && (
          <div className="animate-bounce-in" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{resultEmoji}</div>
            <div style={{ fontWeight: 900, fontSize: '1.5rem', color: resultColor, marginBottom: '0.5rem' }}>
              {resultLabel}
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.25rem' }}>
              {matchResult.score}
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              vs {matchResult.opponent}
            </div>
            <div style={{ color: 'var(--color-secondary)', fontWeight: 700 }}>
              +{matchResult.result === 'win' ? 30 : matchResult.result === 'draw' ? 15 : 10} Rings 💍
            </div>
          </div>
        )}
      </div>

      {/* Standings */}
      <h3 style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        📊 CLASSEMENT
      </h3>
      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr repeat(4, 1fr)', gap: '0.25rem', marginBottom: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
          <span>#</span><span>Équipe</span><span style={{ textAlign: 'center' }}>V</span><span style={{ textAlign: 'center' }}>D</span><span style={{ textAlign: 'center' }}>N</span><span style={{ textAlign: 'center' }}>Pts</span>
        </div>
        {sortedStandings.map((team, i) => {
          const isOurs = team.name === state.soccer.teamName;
          return (
            <div
              key={team.name}
              style={{
                display: 'grid', gridTemplateColumns: '1fr 2fr repeat(4, 1fr)',
                gap: '0.25rem', padding: '0.4rem 0',
                borderBottom: '1px solid var(--bg-border)',
                background: isOurs ? 'rgba(0,212,255,0.05)' : 'transparent',
                borderRadius: isOurs ? '4px' : 0,
                fontSize: '0.85rem',
                color: isOurs ? 'var(--color-primary)' : 'var(--text-primary)',
                fontWeight: isOurs ? 700 : 400,
              }}
            >
              <span>{i + 1}</span>
              <span>{team.name}{isOurs ? ' ⭐' : ''}</span>
              <span style={{ textAlign: 'center' }}>{team.wins}</span>
              <span style={{ textAlign: 'center' }}>{team.losses}</span>
              <span style={{ textAlign: 'center' }}>{team.draws}</span>
              <span style={{ textAlign: 'center', fontWeight: 700 }}>{team.points}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
