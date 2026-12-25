'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={`header${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav wrap" aria-label="Navegación principal">
        <a href="#hero" className="brand" aria-label="Maracuyá Collective – inicio" onClick={close}>
          <img
            src={asset('/assets/img/maracuya_fruit_small.png')}
            alt="Maracuyá Collective"
            className="brand-fruit"
          />
          <span className="brand-text">MARACUYÁ<small>COLLECTIVE</small></span>
        </a>

        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {[
            ['#hero',       'Inicio'],
            ['#nosotros',   'Nosotros'],
            ['#servicios',  'Servicios'],
            ['#experiencia','Experiencia'],
            ['#proceso',    'Proceso'],
            ['#contacto',   'Contacto'],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={close}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <a href="#contacto" className="btn btn-gold" onClick={close}>Hablemos de tu marca</a>
          <button
            className={`burger${open ? ' open' : ''}`}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  );
}
