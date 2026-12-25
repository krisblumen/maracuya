import LogoCarousel from '@/components/LogoCarousel';

export default function WhyUs() {
  return (
    <section className="section why">
      <div className="wrap">
        <div className="why-head reveal">
          <span className="kicker">¿Por qué nosotros?</span>
          <h2>El <span className="gold">expertise</span> de grandes marcas, el alcance de <span className="gold">emprendedores con visión.</span></h2>
          <div className="rule left"><i /></div>
          <p className="lead">
            Combinamos experiencia, estrategia y atención personalizada.
            La experiencia de marcas transnacionales con el cuidado de una boutique.
          </p>
        </div>
        <div className="why-grid">
          {CARDS.map((c, i) => (
            <article key={c.title} className={`why-card reveal d${i + 1}`}>
              <div className="num">0{i + 1}</div>
              <h4>{c.title}</h4>
              <p dangerouslySetInnerHTML={{ __html: c.desc }} />
            </article>
          ))}
        </div>
      </div>
      <LogoCarousel />
    </section>
  );
}

const CARDS = [
  { title: 'Experiencia real',    desc: 'Más de <strong>25 años</strong> en mercadotecnia, publicidad, eventos, medios y desarrollo digital.' },
  { title: 'Atención boutique',   desc: 'Cada proyecto recibe <strong>dirección personalizada</strong>, cuidado visual y estrategia a la medida.' },
  { title: 'Resultados claros',   desc: 'Ideas que no solo se ven bien: <strong>funcionan, conectan</strong> y generan impacto.' },
  { title: 'Visión integral',     desc: 'Entendemos la creatividad, pero también <strong>la operación</strong> necesaria para ejecutarla.' },
];
