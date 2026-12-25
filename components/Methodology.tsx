const STEPS = [
  {
    n: 1,
    title: 'Diagnóstico',
    desc: 'Entendemos tu marca, tus objetivos y tu público.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="4"/>
        <line x1="12" y1="2" x2="12" y2="6"/>
        <line x1="12" y1="18" x2="12" y2="22"/>
        <line x1="2" y1="12" x2="6" y2="12"/>
        <line x1="18" y1="12" x2="22" y2="12"/>
      </svg>
    ),
  },
  {
    n: 2,
    title: 'Estrategia',
    desc: 'Definimos ruta, mensaje, canales y prioridades.',
    icon: (
      <img src="/assets/img/chess_horse_silouete.svg" alt="Caballo de ajedrez" className="node-chess" />
    ),
  },
  {
    n: 3,
    title: 'Conceptualización',
    desc: 'Convertimos la estrategia en ideas creativas accionables.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
        <path d="M9 18h6"/>
        <path d="M10 22h4"/>
        <path d="M9 14v2h6v-2"/>
      </svg>
    ),
  },
  {
    n: 4,
    title: 'Producción',
    desc: 'Ejecutamos con cuidado visual, operativo y técnico.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    ),
  },
  {
    n: 5,
    title: 'Medición',
    desc: 'Evaluamos resultados para optimizar crecimiento y alcance.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18"/>
        <path d="M7 16v-5"/>
        <path d="M11 16V7"/>
        <path d="M15 16v-3"/>
        <path d="m19 9-5 5-4-4-3 3"/>
      </svg>
    ),
  },
];

export default function Methodology() {
  return (
    <section className="section method" id="proceso">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="kicker">Metodología 360°</span>
          <h2>De la idea brillante </h2>
          <h2><span className="gold retro-floral">al resultado real.</span></h2>
          <div className="rule"><i /></div>
        </div>
        <div className="timeline">
          {STEPS.map((s) => (
            <div key={s.n} className={`step reveal d${Math.min(s.n, 4)}`}>
              <div className="node">{s.icon}</div>
              <div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
