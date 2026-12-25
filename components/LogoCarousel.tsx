import { asset } from '@/lib/asset';

const LOGOS = [
  { src: asset('/assets/logos_client/logo_Herdez.png'),      alt: 'Herdez' },
  { src: asset('/assets/logos_client/logo_armorall.png'),    alt: 'Armor All' },
  { src: asset('/assets/logos_client/logo_bbva.png'),        alt: 'BBVA' },
  { src: asset('/assets/logos_client/logo_chevrolet.png'),   alt: 'Chevrolet' },
  { src: asset('/assets/logos_client/logo_comex.png'),       alt: 'Comex' },
  { src: asset('/assets/logos_client/logo_continental.png'), alt: 'Continental' },
  { src: asset('/assets/logos_client/logo_cummins.png'),     alt: 'Cummins' },
  { src: asset('/assets/logos_client/logo_energizer.png'),   alt: 'Energizer' },
  { src: asset('/assets/logos_client/logo_gerber.png'),      alt: 'Gerber' },
  { src: asset('/assets/logos_client/logo_gnp.png'),         alt: 'GNP' },
  { src: asset('/assets/logos_client/logo_hasbro.png'),      alt: 'Hasbro' },
  { src: asset('/assets/logos_client/logo_jose_cuervo.png'), alt: 'José Cuervo' },
  { src: asset('/assets/logos_client/logo_la_sierra.png'),   alt: 'La Sierra' },
  { src: asset('/assets/logos_client/logo_macallan.png'),    alt: 'The Macallan' },
  { src: asset('/assets/logos_client/logo_moet.png'),        alt: 'Moët & Chandon' },
  { src: asset('/assets/logos_client/logo_neutrogena.png'),  alt: 'Neutrogena' },
  { src: asset('/assets/logos_client/logo_neyamo.png'),      alt: 'Neyamo' },
  { src: asset('/assets/logos_client/logo_orendain.png'),    alt: 'Orendain' },
  { src: asset('/assets/logos_client/logo_oreo.png'),        alt: 'Oreo' },
  { src: asset('/assets/logos_client/logo_pg.png'),          alt: 'P&G' },
  { src: asset('/assets/logos_client/logo_sangfor.png'),     alt: 'Sangfor' },
  { src: asset('/assets/logos_client/logo_sarelly.png'),     alt: 'Sarelly' },
  { src: asset('/assets/logos_client/logo_telmex.png'),      alt: 'Telmex' },
  { src: asset('/assets/logos_client/logo_vw.png'),          alt: 'Volkswagen' },
];

export default function LogoCarousel() {
  return (
    <div className="logo-carousel-wrap">
      <p className="logo-carousel-label">Marcas con las que hemos trabajado</p>
      <div className="logo-carousel-track-outer">
        {/* Duplicamos el set para el loop infinito */}
        <div className="logo-carousel-track">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <div key={i} className="logo-item">
              <img src={logo.src} alt={logo.alt} loading="eager" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
