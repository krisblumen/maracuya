import { WA_URL } from '@/lib/config';

export default function CTA() {
  return (
    <section className="section cta">
      <div className="wrap reveal">
        <h2>Hagamos que tu marca no solo sea vista,</h2>
        <h2 style={{ marginTop: '25px' }}><span className="gold retro-floral">Que sea Elegida.</span></h2>
        <p>Cuéntanos qué quieres lograr. Nosotros te ayudamos a convertirlo en una estrategia clara, creativa y ejecutable.</p>
        <div className="cta-actions">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa" aria-label="Contactar por WhatsApp">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M17.5 14.4c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.1s-.8.9-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L9 6.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z"/>
              <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18.3c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.3 8.3 0 1 1 12 20.3Z"/>
            </svg>
            Hablemos por WhatsApp
          </a>
          <a href="#contacto" className="btn btn-outline">Solicitar propuesta</a>
        </div>
      </div>
    </section>
  );
}
