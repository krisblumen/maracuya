'use client';
import { useState } from 'react';
import { CONFIG, WA_URL } from '@/lib/config';
import { asset } from '@/lib/asset';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status,  setStatus]  = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }

    setStatus('sending');

    try {
      const res  = await fetch(asset('/contact.php'), {
        method: 'POST',
        body:   new FormData(form),
      });
      const data = await res.json();

      if (data.success) {
        setStatus('success');
        setMessage(data.message);
        form.reset();
        setTimeout(() => setStatus('idle'), 7000);
      } else {
        setStatus('error');
        setMessage(data.message || 'Error al enviar. Intenta de nuevo.');
        setTimeout(() => setStatus('idle'), 6000);
      }
    } catch {
      setStatus('error');
      setMessage('Error de conexión. Intenta de nuevo o escríbenos por WhatsApp.');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  return (
    <section className="section contact" id="contacto">
      <div className="wrap">
        <div className="contact-grid">
          {/* Info */}
          <div className="info reveal">
            <span className="kicker">Hablemos</span>
            <h2>Cuéntanos qué quieres lograr.</h2>
            <div className="rule left"><i /></div>
            <p>
              Estamos en Ciudad de México y trabajamos con marcas de cualquier tamaño.
              Escríbenos y construimos juntos la ruta.
            </p>
            <div className="channels">
              <div className="channel">
                <span className="ci">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                </span>
                <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
              </div>
              <div className="channel">
                <span className="ci">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.1s-.8.9-.9 1.1c-.2.2-.3.2-.6.1-1.6-.7-2.7-1.6-3.8-3.6-.3-.5.3-.5.8-1.4.1-.2 0-.4 0-.5L9 6.9c-.2-.4-.4-.4-.6-.4-.5 0-.9.1-1.2.4-1.3 1.3-1 3 .1 4.8 1.3 2 2.6 3 4.9 4.1 2.2 1 2.6.7 3.1.7.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.1-1.3Z"/><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/></svg>
                </span>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">{CONFIG.phoneDisplay}</a>
              </div>
              <div className="channel">
                <span className="ci">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.2-7-10a7 7 0 0 1 14 0c0 4.8-7 10-7 10Z"/><circle cx="12" cy="11" r="2.5"/></svg>
                </span>
                <span>Ciudad de México, MX</span>
              </div>
            </div>
            <p className="closing">
              Creatividad + Estrategia + Experiencia = <span className="gold">Resultados que trascienden.</span>
            </p>
          </div>

          {/* Formulario */}
          <form className="form reveal d1" onSubmit={handleSubmit} noValidate>

            {status === 'success' && (
              <div className="form-ok visible">{message}</div>
            )}
            {status === 'error' && (
              <div className="form-error">{message}</div>
            )}

            <div className="form-row">
              <div className="field">
                <label htmlFor="nombre">Nombre</label>
                <input id="nombre" name="nombre" type="text" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="empresa">Empresa</label>
                <input id="empresa" name="empresa" type="text" autoComplete="organization" />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="telefono">Teléfono</label>
                <input id="telefono" name="telefono" type="tel" autoComplete="tel" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea id="mensaje" name="mensaje" required placeholder="Cuéntanos sobre tu marca y tus objetivos…" />
            </div>

            <button type="submit" className="btn btn-gold" disabled={status === 'sending'}>
              {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
            </button>
            <p className="form-note">Al enviar aceptas nuestro aviso de privacidad. Respuesta en menos de 24 h hábiles.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
