'use client';
import { useEffect, useRef, useState } from 'react';

const ARROW = `<path d="M5 12h14M13 6l6 6-6 6"/>`;

import { asset } from '@/lib/asset';

const FOLIO = [
  asset('/assets/img/folio-branding.png'),
  asset('/assets/img/folio-events.png'),
  asset('/assets/img/folio-campaigns.png'),
  asset('/assets/img/folio-displays.png'),
  asset('/assets/img/folio-audiovisual.png'),
  asset('/assets/img/folio-activations.png'),
];

type Service = {
  key:         string;
  title:       string;
  desc:        string;
  detail:      string;
  icon:        string;
  placeholder?: boolean;
};

const SERVICES: Service[] = [
  {
    key: 'estrategia', title: 'Planeación Estratégica',
    desc:   'Definimos ruta de marca, objetivos, audiencias, mensajes y acciones clave para que cada decisión tenga dirección.',
    detail: 'Desarrollamos un mapa estratégico completo: análisis de mercado, definición de posicionamiento, arquitectura de mensajes y plan de acción por etapas. Todo con métricas claras para medir cada avance y ajustar en tiempo real.',
    icon: '<path d="M3 21h18M5 21V10l4-3 5 4 5-4v14M9 21v-5h4v5"/>',
  },
  {
    key: 'externo', title: 'Marketing Externo',
    desc:   'Estrategias fuera del entorno digital para generar presencia, recordación y conexión real con el público.',
    detail: 'Diseñamos campañas de presencia física: espectaculares, activaciones en punto de venta, material BTL y estrategias de visibilidad en espacios clave para tu audiencia objetivo.',
    icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/>',
  },
  {
    key: 'giveaways', title: 'Giveaways',
    desc:   'Dinámicas, regalos y experiencias memorables que fortalecen la relación entre marca y audiencia.',
    detail: 'Desde la conceptualización de la dinámica hasta la selección de productos, personalización, logística y entrega. Creamos momentos de conexión genuina entre tu marca y tus clientes.',
    icon: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M4 13h16M12 9v11M12 9C9 9 8 4 12 5c4-1 3 4 0 4Z"/>',
  },
  {
    key: 'display', title: 'Producción de Display',
    desc:   'Diseñamos y producimos elementos visuales para punto de venta, activaciones y experiencias de marca.',
    detail: 'Tótems, stands, señalización, exhibidores y mobiliario de marca. Todo diseñado con coherencia visual y producido con materiales de calidad para impactar en cada espacio.',
    icon: '<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8M12 17v4"/>',
  },
  {
    key: 'experiencial', title: 'Marketing Experiencial',
    desc:   'Creamos experiencias que se viven, se recuerdan y se comparten.',
    detail: 'Diseñamos journeys de marca inmersivos: desde instalaciones artísticas hasta activaciones sensoriales. Cada punto de contacto está cuidado para generar emoción y recordación duradera.',
    icon: '<path d="M12 3l1.8 4.8L19 9l-3.6 3.5L16 19l-4-2.5L8 19l.6-6.5L5 9l5.2-1.2L12 3Z"/>',
  },
  {
    key: 'eventos', title: 'Eventos y Venues',
    desc:   'Conceptualización, coordinación y producción de eventos corporativos, comerciales y de marca.',
    detail: 'Manejamos todo el ciclo del evento: concepto, selección de venue, proveedores, coordinación en sitio, protocolo y métricas de experiencia. Eventos que reflejan el nivel de tu marca.',
    icon: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 9h18M8 3v4M16 3v4M8 14h3"/>',
  },
  {
    key: 'catering', title: 'Catering y Lunch',
    desc:   'Soluciones gastronómicas para eventos, capacitaciones, reuniones y experiencias corporativas.',
    detail: 'Coordinamos opciones de catering alineadas a la imagen del evento: desde coffee breaks ejecutivos hasta montajes temáticos gourmet. Supervisamos cada detalle gastronómico.',
    icon: '<path d="M6 3v8M9 3v8M6 7h3M7.5 11v10M16 3c-2 0-2 5-2 7h4c0-2 0-7-2-7ZM16 10v11"/>',
  },
  {
    key: 'ambienta', title: 'Ambientación',
    desc:   'Diseñamos atmósferas visuales coherentes con la identidad y objetivo de cada proyecto.',
    detail: 'Iluminación, flores, textiles, mobiliario y elementos decorativos que crean una atmósfera coherente. Cada espacio habla de tu marca antes de que alguien diga una sola palabra.',
    icon: '<circle cx="12" cy="12" r="8"/><circle cx="8.5" cy="10" r="1"/><circle cx="15.5" cy="10" r="1"/><circle cx="12" cy="15.5" r="1"/>',
  },
  {
    key: 'digital', title: 'Servicios Digitales',
    desc:   'Sitios web, contenidos, estrategias digitales y recursos visuales para fortalecer tu presencia online.',
    detail: 'Diseño y desarrollo web, estrategia de contenidos, identidad visual digital, gestión de redes y recursos gráficos para campañas. Presencia digital coherente y efectiva.',
    icon: '<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M2 21h20M9 8l-2 2 2 2M15 8l2 2-2 2"/>',
  },
  {
    key: 'paid', title: 'Paid Media',
    desc:   'Estrategias pagadas para aumentar alcance, generar leads y optimizar resultados.',
    detail: 'Gestión de campañas en Meta Ads, Google Ads y plataformas clave. Segmentación precisa, optimización continua y reportes de rendimiento para maximizar tu inversión publicitaria.',
    icon: '<path d="M3 17l5-5 4 3 8-8M21 7v5M21 7h-5"/>',
  },
  {
    key: 'influencer', title: 'Influencer Marketing',
    desc:   'Gestión de colaboraciones con los perfiles adecuados para amplificar el mensaje de marca.',
    detail: 'Seleccionamos creadores alineados a tus valores, gestionamos briefings, supervisamos contenido y medimos impacto real. Colaboraciones auténticas con la audiencia correcta.',
    icon: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5c2 1 2 5 0 6M18 3c3.5 1.8 3.5 8.2 0 10"/>',
  },
  {
    key: 'imagen', title: 'Imagen Corporativa',
    desc:   'Identidad visual, aplicaciones gráficas, presentaciones, papelería y comunicación institucional.',
    detail: 'Creación o renovación de identidad visual: logotipo, paleta, tipografía, usos de marca y manual completo. También aplicaciones: presentaciones, papelería, uniformes y señalética.',
    icon: '<circle cx="12" cy="9" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0M9 4l3-1 3 1"/>',
  },
  {
    key: 'audiovisual', title: 'Producción Audio Visual',
    desc:   'Fotografía, video, contenido comercial, edición y postproducción con enfoque estratégico.',
    detail: 'Producción fotográfica y videográfica profesional: comerciales de marca, reels, cápsulas de contenido, cobertura de eventos y postproducción. Contenido que comunica y vende.',
    icon: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  },
  // 3 tarjetas genéricas para completar la fila 4×4
  {
    key: 'apps', title: 'Desarrollo de Apps Móviles',
    desc:   'Desarrollamos Apps a la medida de tus necesidades (registro para promociones, escaneo de códigos QR, y más).',
    detail: 'Aplicaciones nativas para iPhone y iPad con las últimas tecnologías de Apple, garantizando rendimiento óptimo y experiencia de usuario excepcional. También desarrollamos apps nativas Android con Kotlin, aprovechando al máximo las capacidades del ecosistema Android con código moderno y mantenible.',
    icon: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/><path d="M9 7h6"/><path d="M9 11h6"/>',
  },
  {
    key: 'backend', title: 'Backend para Apps y Sistemas Web',
    desc:   'Desarrollamos Backends para administración de tus apps móviles y web.',
    detail: 'Creamos backends personalizados que funcionan como el centro operativo de tus aplicaciones móviles y plataformas web. Desde la administración de contenido hasta el análisis de datos, registro de clientes, venta de tickets online, generación de códigos QR y boletos digitales, desarrollamos soluciones escalables para que tu negocio opere con mayor eficiencia, control y visión estratégica.',
    icon: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 8h.01M11 8h.01M7 11h5"/>',
  },
  {
    key: 'ai', title: 'Le ponemos cerebro digital a la operación',
    desc:   'Diseñamos soluciones a la medida que se adaptan a los objetivos de tu negocio/empresa.',
    detail: 'Nuestro servicio permite incorporar capacidades avanzadas como automatización de procesos, análisis inteligente de datos, asistentes virtuales, predicción de comportamientos, clasificación de información y optimización operativa, sin necesidad de reemplazar por completo la infraestructura actual del cliente. Diseñamos soluciones a la medida que se adaptan a los objetivos del negocio, mejoran la eficiencia, reducen tiempos de operación y convierten los sistemas tradicionales en herramientas más inteligentes, escalables y competitivas.',
    icon: '<path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 0 6h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1 0-6h1V6a4 4 0 0 1 4-4z"/><path d="M9 12h6M12 9v6"/>',
  },
];

export default function Services() {
  const [active,   setActive]   = useState<string | null>(null);
  // Visibilidad manejada en React para que no se pierda en re-renders
  const [seen,     setSeen]     = useState<Set<string>>(new Set());
  const [headSeen, setHeadSeen] = useState(false);
  const cardRefs  = useRef<Map<string, HTMLElement | null>>(new Map());
  const headRef   = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const newSeen: string[] = [];
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          const key = (e.target as HTMLElement).dataset.key;
          if (key) {
            newSeen.push(key);
          } else {
            // es el section-head
            setHeadSeen(true);
          }
          io.unobserve(e.target);
        });
        if (newSeen.length) setSeen(prev => {
          const next = new Set(prev);
          newSeen.forEach(k => next.add(k));
          return next;
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    if (headRef.current) io.observe(headRef.current);
    cardRefs.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggle = (key: string, isPlaceholder?: boolean) => {
    if (isPlaceholder) return;
    setActive(prev => (prev === key ? null : key));
  };

  return (
    <section className="section services" id="servicios">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headSeen ? ' in' : ''}`}>
          <span className="kicker">Propuesta integral</span>
          <h2>Tu marca grande o pequeña,</h2>
          <h1><span className="gold retro-floral">vendiendo mas y conectando mejor.</span></h1>
          <div className="rule"><i /></div>
          <p className="lead" style={{ margin: '0 auto' }}>
            Combinamos estrategia, producción, medios y experiencias para llevar tu marca de la idea al resultado real.
          </p>
        </div>

        <div className={`svc-grid${active ? ' has-expanded' : ''}`}>
          {SERVICES.map(({ key, title, desc, detail, icon, placeholder }, n) => (
            <article
              key={key}
              data-key={key}
              ref={el => { cardRefs.current.set(key, el); }}
              className={[
                'svc',
                `d${(n % 4) + 1}`,
                seen.has(key)  ? 'in'                                                  : '',
                active === key ? (n % 4 === 3 ? 'expanded expanded-left' : 'expanded') : '',
                placeholder    ? 'placeholder'                                         : '',
              ].filter(Boolean).join(' ')}
              onClick={() => toggle(key, placeholder)}
            >
              {/* Contenido base siempre visible */}
              <div className="svc-base">
                <div className="badge">
                  <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round"
                    dangerouslySetInnerHTML={{ __html: icon }} />
                </div>
                <h4>{title}</h4>
                <p>{desc}</p>

                {active === key ? (
                  <button
                    className="svc-close"
                    onClick={e => { e.stopPropagation(); setActive(null); }}
                  >
                    Cerrar ×
                  </button>
                ) : !placeholder && (
                  <span className="more">
                    Ver más{' '}
                    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round"
                      dangerouslySetInnerHTML={{ __html: ARROW }} />
                  </span>
                )}
              </div>

              {/* Contenido extra — solo visible al expandir */}
              {!placeholder && (
                <div className="svc-extra">
                  <img
                    src={FOLIO[n % FOLIO.length]}
                    alt={title}
                    loading="lazy"
                  />
                  <p className="svc-detail">{detail}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
