'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';

const SLIDES = [
  { src: asset('/assets/img/slider-strategy.png'),    alt: 'Mesa creativa de estrategia con moodboards y muestras de color en ambiente boutique premium' },
  { src: asset('/assets/img/slider-production.png'),  alt: 'Behind the scenes de producción de evento, equipo montando un espacio elegante con iluminación premium' },
  { src: asset('/assets/img/slider-team.png'),        alt: 'Reunión estratégica del equipo creativo revisando campaña y storytelling de marca' },
  { src: asset('/assets/img/slider-experience.png'),  alt: 'Experiencia de marca inmersiva en evento boutique con ambientación elegante en tonos morados y dorados' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (n: number) => setCurrent((n + SLIDES.length) % SLIDES.length);

  const start = () => { timerRef.current = setInterval(() => setCurrent(i => (i + 1) % SLIDES.length), 6000); };
  const stop  = () => { if (timerRef.current) clearInterval(timerRef.current); };

  useEffect(() => { start(); return stop; }, []);

  const handleDot = (i: number) => { stop(); go(i); start(); };

  return (
    <section className="hero" id="hero" onMouseEnter={stop} onMouseLeave={start}>
      {/* Slider */}
      <div className="slider" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <div key={i} className={`slide${i === current ? ' active' : ''}`}>
            <img src={s.src} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="hero-inner wrap">
        <img
          src={asset('/assets/img/Logo_maracuya_XL.png')}
          alt="Maracuyá Collective"
          className="hero-logo"
          loading="eager"
        />
        <span className="kicker">Agencia boutique · CDMX</span>
        <h1 className="hero-headline">
          <span className="hero-line-white">Ideas que venden.</span>
          <span className="hero-line-gold">Experiencias que Conectan.</span>
        </h1>
        <p className="sub">Convertimos ideas en experiencias, campañas y proyectos con dirección real.</p>
        <p className="blurb">
          Maracuyá Collective une creatividad, estrategia y experiencia operativa para que tu marca
          no solo se vea bien: <strong>venda más, conecte mejor y trascienda.</strong>
        </p>
        <div className="hero-actions">
          <a href="#contacto" className="btn btn-gold">Crear mi estrategia</a>
          <a href="#servicios" className="btn btn-ghost-light">Ver servicios</a>
        </div>
      </div>

      {/* Dots */}
      <div className="dots" role="tablist" aria-label="Selección de imagen del banner">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-label={`Imagen ${i + 1}`}
            className={i === current ? 'active' : ''}
            onClick={() => handleDot(i)}
          />
        ))}
      </div>

      <div className="scroll-hint" aria-hidden="true">SCROLL</div>
    </section>
  );
}
