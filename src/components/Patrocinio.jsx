import { useState } from 'react';

const WHATSAPP_URL = 'https://wa.me/5493704619259';

const banda = [
  {
    nombre: 'Antónica',
    rol: 'Voz y dirección artística',
    foto: '/images/banda-antonella.jpg',
  },
  {
    nombre: 'David Penayo',
    rol: 'Guitarra y coros',
    foto: '/images/banda-david.jpg',
    // foto horizontal: corregimos el encuadre para que quede centrado en él
    posicion: '58% 50%',
  },
  {
    nombre: 'Nicolás Chatruc',
    rol: 'Bajo',
    foto: '/images/banda-nicolas.jpg',
  },
  {
    nombre: 'Horacio Fernández',
    rol: 'Batería y coros',
    foto: '/images/banda-horacio.jpg',
  },
  {
    nombre: 'Jhon Saucedo',
    rol: 'Teclados',
    foto: '/images/banda-jhon.jpg',
  },
];

function MemberCard({ persona }) {
  const [fallo, setFallo] = useState(false);
  const iniciales = persona.nombre
    .split(' ')
    .map((parte) => parte[0])
    .join('')
    .slice(0, 2);

  return (
    <div className="member-card">
      <div className="member-photo">
        {fallo ? (
          <span className="member-iniciales" aria-hidden="true">
            {iniciales}
          </span>
        ) : (
          <img
            src={persona.foto}
            alt={`${persona.nombre}, ${persona.rol} de Antónica`}
            loading="lazy"
            style={persona.posicion ? { objectPosition: persona.posicion } : undefined}
            onError={() => setFallo(true)}
          />
        )}
      </div>
      <h3>{persona.nombre}</h3>
      <p>{persona.rol}</p>
    </div>
  );
}

const destinos = [
  {
    titulo: 'Shows y movilidad',
    detalle:
      'Producción de eventos propios, gastos de presentación y traslados dentro y fuera de Formosa.',
  },
  {
    titulo: 'Producción audiovisual',
    detalle:
      'Nuevos videoclips y otras producciones que den continuidad al trabajo iniciado con Géminis.',
  },
  {
    titulo: 'Equipamiento e instrumentos',
    detalle:
      'Compra y mejora de equipos e instrumentos para ensayar y tocar en vivo.',
  },
  {
    titulo: 'Marketing y merchandising',
    detalle:
      'Difusión del proyecto, remeras, edición física del disco y otros productos de Antónica.',
  },
];

const planes = [
  {
    nombre: 'Bronce',
    precio: '$200.000 ARS / mes',
    beneficios: [
      '1 historia por mes en Instagram con mención y etiqueta.',
      'Logo junto a otras marcas aliadas en piezas digitales seleccionadas de eventos propios.',
    ],
  },
  {
    nombre: 'Plata',
    precio: '$300.000 ARS / mes',
    beneficios: [
      '2 historias por mes en Instagram con mención y etiqueta.',
      '1 publicación o reel cada dos meses con la marca.',
      'Logo en las piezas de difusión acordadas para eventos propios.',
    ],
  },
  {
    nombre: 'Oro',
    precio: '$500.000 ARS / mes',
    beneficios: [
      '3 historias por mes en Instagram con mención y etiqueta.',
      '1 publicación o reel por mes con la marca.',
      'Logo destacado en piezas de difusión acordadas.',
      'Posibilidad de presencia en un próximo videoclip, en créditos o dentro de la pieza, según calendario y acuerdo.',
    ],
  },
];

const invitaciones = [
  {
    titulo: 'Una reunión para organizar la colaboración',
    detalle:
      'Conozco los objetivos de tu marca y acordamos qué acciones podemos hacer y en qué fechas.',
  },
  {
    titulo: 'Una invitación a un ensayo',
    detalle:
      'Conocés a la banda, la escuchás en vivo y ves cómo trabajo antes del show.',
  },
];

export default function Patrocinio() {
  return (
    <section className="patrocinio" id="patrocinio">
      <div className="section-head">
        <div className="eyebrow">Patrocinio</div>
        <h2>De Formosa a nuevos escenarios</h2>
        <p className="covers-intro">
          Antónica no es solo un proyecto de canciones: es una apuesta a que la
          música hecha en Formosa circule, se vea y llegue cada vez más lejos.
          Si tu marca quiere acompañar esa etapa, acá te cuento cómo. La
          historia del proyecto y el disco están en{' '}
          <a className="inline-link" href="#bio">Sobre mí</a> y en{' '}
          <a className="inline-link" href="#musica">Mi música</a>.
        </p>
      </div>

      <div className="patrocinio-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          La banda
        </div>
        <p className="body-copy">
          Estas son las personas que hacen posible cada fecha. Mi voz y la
          dirección artística, y cuatro músicos que dan forma al sonido en vivo
          de Antónica.
        </p>
        <div className="banda-grid">
          {banda.map((persona) => (
            <MemberCard key={persona.nombre} persona={persona} />
          ))}
        </div>
      </div>

      <div className="patrocinio-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          Adónde va el aporte
        </div>
        <div className="info-grid info-grid-2">
          {destinos.map((d) => (
            <div className="info-card" key={d.titulo}>
              <h3>{d.titulo}</h3>
              <p>{d.detalle}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="patrocinio-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          Planes de patrocinio
        </div>
        <p className="body-copy">
          Los tres planes tienen un compromiso inicial de seis meses. Los
          aportes son mensuales y están expresados en pesos argentinos.
        </p>
        <div className="plan-grid">
          {planes.map((plan) => (
            <div className="plan-card" key={plan.nombre}>
              <h3>{plan.nombre}</h3>
              <span className="plan-price">{plan.precio}</span>
              <ul className="formato-list">
                {plan.beneficios.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="plan-card plan-puntual">
          <h3>Alianza puntual</h3>
          <span className="plan-price">Aporte por única vez</span>
          <ul className="formato-list">
            <li>
              Monto y beneficios a convenir para acompañar un show propio, un
              lanzamiento o un videoclip.
            </li>
            <li>
              También evalúo canjes o aportes mixtos en transporte, producción
              audiovisual u otros servicios, como parte de un plan o de una
              acción puntual.
            </li>
          </ul>
        </div>

        <p className="plan-note">
          <strong>Los planes no incluyen la contratación de un show.</strong>{' '}
          Las piezas y las fechas se coordinan con la marca según el calendario
          del proyecto.
        </p>
      </div>

      <div className="patrocinio-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          Conocé a Antónica de cerca
        </div>
        <div className="invitacion-grid">
          {invitaciones.map((i) => (
            <div className="info-card" key={i.titulo}>
              <h3>{i.titulo}</h3>
              <p>{i.detalle}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="patrocinio-cta">
        <h3>Hablemos de una alianza</h3>
        <p className="body-copy" style={{ textAlign: 'center', margin: 0 }}>
          Si tu marca quiere impulsar música hecha en Formosa, conversemos
          sobre qué etapa del proyecto le gustaría acompañar.
        </p>
        <a
          className="listen-btn"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
        >
          Escribime por WhatsApp
        </a>
      </div>
    </section>
  );
}
