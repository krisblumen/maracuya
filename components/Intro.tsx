export default function Intro() {
  return (
    <section className="section intro" id="nosotros">
      <div className="wrap">
        <div className="intro-grid">
          <div className="reveal">
            <span className="kicker">¿Qué es Maracuyá Collective?</span>
            <h2>Creatividad con <span className="gold">dirección real.</span></h2>
            <div className="rule left"><i /></div>
            <p className="lead">
              No se trata únicamente de ejecutar ideas visuales. Se trata de desarrollar proyectos con visión,
              estructura y experiencia. En Maracuyá transformamos conceptos en{' '}
              <strong>estrategias accionables, campañas memorables y experiencias que conectan</strong> con el consumidor.
            </p>
            <p className="lead" style={{ marginTop: 18 }}>
              Maracuyá Collective no vende solamente creatividad. Vende{' '}
              <span className="gold" style={{ fontWeight: 600 }}>dirección, experiencia</span>{' '}
              y la capacidad de convertir ideas en resultados reales.
            </p>
          </div>

          <div className="pillars">
            {PILLARS.map((p, i) => (
              <article key={p.title} className={`pillar reveal d${i + 1}`}>
                <div className="ico">
                  <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: p.icon }} />
                </div>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    title: 'Estrategia',
    desc: 'Cada decisión con dirección, objetivos claros y propósito.',
    icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  },
  {
    title: 'Creatividad',
    desc: 'Ideas que no solo se ven bien: funcionan y se recuerdan.',
    icon: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.5.4.6.9.6 1.2v0h6v0c0-.3.1-.8.6-1.2A6 6 0 0 0 12 3Z"/>',
  },
  {
    title: 'Experiencia',
    desc: 'Más de 25 años entendiendo la operación detrás de cada idea.',
    icon: '<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>',
  },
  {
    title: 'Resultados',
    desc: 'Impacto que conecta, posiciona y genera crecimiento real.',
    icon: '<path d="M4 19V5M4 19h16M8 16l3-4 3 2 4-6"/>',
  },
];
