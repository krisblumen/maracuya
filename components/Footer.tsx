import { CONFIG, WA_URL } from '@/lib/config';
import { asset } from '@/lib/asset';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src={asset('/assets/img/Logo_maracuya_SM.png')} alt="Maracuyá Collective" className="foot-logo" />
            <p>Estrategia que conecta, ideas que trascienden.</p>
          </div>
          <div>
            <h5>Navegación</h5>
            <ul>
              {[['#nosotros','Nosotros'],['#servicios','Servicios'],['#experiencia','Experiencia'],['#proceso','Proceso'],['#contacto','Contacto']].map(([h,l]) => (
                <li key={h}><a href={h}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Contacto</h5>
            <ul>
              <li><a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></li>
              <li><a href={WA_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><span>Ciudad de México, MX</span></li>
            </ul>
            <div className="socials">
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 13v4"/></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2.2l.8-3H14V8.5c0-.3.2-.5.5-.5Z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <p className="foot-tag">Creatividad + Estrategia + Experiencia = Resultados que trascienden.</p>
        <div className="foot-bottom">
          <span>© {year} Maracuyá Collective. Todos los derechos reservados.</span>
          <a href="#">Aviso de privacidad</a>
        </div>
      </div>
    </footer>
  );
}
