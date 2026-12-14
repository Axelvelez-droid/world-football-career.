
import { useState } from 'react';

type GameMode = 'player' | 'manager' | null;

export default function App() {
  const [mode, setMode] = useState<GameMode>(null);
  const [name, setName] = useState('');
  const [club, setClub] = useState('');

  return (
    <main className="app">
      <header className="topbar">
        <span className="brand">⚽ WORLD FOOTBALL CAREER</span>
        <span className="season">TEMPORADA 2026/27</span>
      </header>

      <section className="hero">
        <p className="eyebrow">TU HISTORIA. TU LEGADO.</p>
        <h1>EL FÚTBOL<br /><span>ESTÁ EN TUS MANOS.</span></h1>
        <p className="description">
          Construí tu carrera, conquistá títulos y escribí tu propia historia
          en el mundo del fútbol.
        </p>
      </section>

      {!mode ? (
        <section className="modes">
          <h2>ELEGÍ TU CAMINO</h2>
          <button className="mode-card" onClick={() => setMode('player')}>
            <span>👟</span>
            <div><h3>MODO JUGADOR</h3><p>Convertite en una leyenda.</p></div>
            <b>→</b>
          </button>
          <button className="mode-card" onClick={() => setMode('manager')}>
            <span>📋</span>
            <div><h3>MODO ENTRENADOR</h3><p>Construí un equipo campeón.</p></div>
            <b>→</b>
          </button>
        </section>
      ) : (
        <section className="creation">
          <button className="back" onClick={() => setMode(null)}>← VOLVER</button>
          <h2>{mode === 'player' ? 'CREAR FUTBOLISTA' : 'CREAR ENTRENADOR'}</h2>
          <label>Nombre</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Escribí tu nombre" />
          <label>Club inicial</label>
          <input value={club} onChange={e => setClub(e.target.value)} placeholder="Escribí tu club" />
          <button className="start" onClick={() => alert(`¡Carrera preparada para ${name || 'Jugador'}! Club: ${club || 'Por elegir'}`)}>
            COMENZAR CARRERA →
          </button>
        </section>
      )}

      <footer>WORLD FOOTBALL CAREER © 2026 · UNA NUEVA ERA DEL FÚTBOL</footer>
    </main>
  );
}
