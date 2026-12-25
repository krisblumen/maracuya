import { asset } from '@/lib/asset';

const TILES = [
  { src: asset('/assets/img/folio-events.png'),      label: 'Producción de eventos', alt: 'Producción de eventos premium con ambientación elegante' },
  { src: asset('/assets/img/folio-displays.png'),    label: 'Displays',              alt: 'Montaje de display corporativo premium para punto de venta' },
  { src: asset('/assets/img/folio-activations.png'), label: 'Activaciones',          alt: 'Activación de marca sensorial con personas interactuando' },
  { src: asset('/assets/img/folio-branding.png'),    label: 'Branding',              alt: 'Sistema de identidad visual y papelería editorial premium' },
  { src: asset('/assets/img/folio-campaigns.png'),   label: 'Campañas 360°',         alt: 'Campaña integral de marca con planificación de medios' },
  { src: asset('/assets/img/folio-audiovisual.png'), label: 'Audiovisual',           alt: 'Set de grabación de contenido comercial con luces y cámara' },
];

export default function Portfolio() {
  return (
    <section className="section folio" id="experiencia">
      <div className="wrap">
        <div className="folio-head reveal">
          <span className="kicker">Experiencia</span>
          <h2>Experiencias que <span className="gold">conectan.</span></h2>
          <div className="rule left"><i /></div>
          <p className="lead">
            Producción de eventos, displays, activaciones, branding, campañas, contenido audiovisual y estrategia digital.
          </p>
        </div>

        <div className="masonry reveal">
          {TILES.map((t) => (
            <figure key={t.src} className="tile" data-label={t.label}>
              <img src={t.src} alt={t.alt} loading="lazy" />
            </figure>
          ))}
        </div>

        <p className="folio-quote reveal">
          &ldquo;La experiencia estratégica de marcas transnacionales con la{' '}
          <span className="gold">atención personalizada de una boutique.</span>&rdquo;
        </p>
      </div>
    </section>
  );
}
