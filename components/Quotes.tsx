'use client';
import { useEffect, useState } from 'react';

const PHRASES = [
  <>Estrategia que conecta, <span className="gold">ideas que trascienden.</span></>,
  <><span className="gold">Creatividad</span> con propósito.</>,
  <>No se trata solo de crear. <span className="gold">Se trata de saber dirigir.</span></>,
  <>Tu marca no solo debe ser vista. <span className="gold">Debe ser elegida.</span></>,
];

export default function Quotes() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % PHRASES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="section quotes">
      <div className="wrap">
        <p className="mini">Maracuyá Collective</p>
        <div className="quote-stage">
          {PHRASES.map((phrase, idx) => (
            <p key={idx} className={`quote${idx === i ? ' active' : ''}`}>{phrase}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
