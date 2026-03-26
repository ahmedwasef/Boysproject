import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../App';

export function Shop() {
  const { state } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1rem', textAlign: 'center' }}>
      <div className="overdrive-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>BOUTIQUE</div>
      <div style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        Utilise tes Crédits Overdrive pour obtenir des avantages!
      </div>
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💰</div>
        <div style={{ fontWeight: 900, fontSize: '2rem', color: 'var(--color-secondary)' }}>{state.credits}</div>
        <div style={{ color: 'var(--text-muted)' }}>Crédits disponibles</div>
      </div>
      <button className="btn-primary" style={{ width: '100%' }} onClick={() => navigate('/bank')}>
        Aller à la Banque Overdrive →
      </button>
    </div>
  );
}
