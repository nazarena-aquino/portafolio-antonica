import { useState } from 'react';

const WHATSAPP_URL = 'https://wa.me/5493704619259';

const lugares = [
  {
    titulo: 'Bares y pubs',
    detalle: 'Restaurantes, ciclos y noches con música en vivo.',
  },
  {
    titulo: 'Festivales',
    detalle: 'Escenarios y eventos culturales.',
  },
  {
    titulo: 'Eventos privados y empresariales',
    detalle: 'Fiestas, aniversarios y celebraciones de empresa.',
  },
  {
    titulo: 'Teatros',
    detalle: 'Salas con sonido y puesta de luces.',
  },
  {
    titulo: 'Centros culturales',
    detalle: 'Espacios con programación artística.',
  },
];

const difusion = [
  'Publicaciones en redes',
  'Historias y reels',
  'Flyer colaborativo',
  'Difusión entre contactos',
  'Videos de invitación',
  'Entrevistas',
  'Registro audiovisual del evento',
];

const condiciones = [
  'Fuera de la provincia de Formosa el presupuesto es personalizado: contempla traslados, viáticos, alojamiento, comidas y catering.',
  'Para eventos privados y fiestas, la fecha se confirma con el 50% del presupuesto total. Si el evento se suspende o cancela, el importe abonado no es reembolsable.',
  'La contratación queda sujeta a disponibilidad, a la aceptación del presupuesto y al cumplimiento de las condiciones acordadas.',
];

const rider = [
  {
    titulo: 'Formación',
    items: [
      'Voz principal: Antónica.',
      'David Penayo: guitarra y coros.',
      'Nicolás Chatruc: bajo.',
      'Horacio Fernández: batería Gretsch y coros.',
      'Jhon Saucedo: teclados.',
      'A futuro, posibilidad de secuencias y pistas desde computadora.',
    ],
  },
  {
    titulo: 'Espacio y producción',
    items: [
      'Espacio cómodo para cinco integrantes.',
      'Corriente eléctrica de 220 V.',
      'Armado y prueba de sonido: aproximadamente 2 horas.',
      'Camerino y agua para músicos, preferentemente.',
    ],
  },
  {
    titulo: 'Canales y monitoreo',
    items: [
      'Bajo: 1 línea con DI y monitor de piso.',
      'Guitarra: 1 canal con micrófono dinámico tipo SM57/e609 o línea XLR desde amplificador.',
      'Coro de guitarra: 1 micrófono vocal tipo SM58 con atril alto.',
      'Batería: 6 micrófonos, soportes Gibraltar, monitor o línea in-ear y SM58 para coros.',
      'Teclado: 1 línea, monitor de piso o in-ear.',
      'Voz: 1 línea; micrófono con cable o inalámbrico según el evento.',
    ],
  },
];

export default function Contratacion() {
  const [fotoError, setFotoError] = useState(false);

  return (
    <section className="contratacion" id="contratacion">
      <div className="section-head">
        <div className="eyebrow">Contratación</div>
        <h2>Hablemos de una fecha</h2>
        <p className="covers-intro">
          Me gusta pensar cada show como una fecha que también se comunica: no
          es solo subir a un escenario, es construir un momento que tu público
          se lleve puesto. Acá te cuento todo lo que necesitás saber para
          contratarme.
        </p>
      </div>

      <div className="contratacion-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          Dónde puedo tocar
        </div>
        <div className="info-grid">
          {lugares.map((l) => (
            <div className="info-card" key={l.titulo}>
              <h3>{l.titulo}</h3>
              <p>{l.detalle}</p>
            </div>
          ))}
        </div>
        <p className="contratacion-note">
          Si tu espacio no entra en ninguna de estas categorías, escribime
          igual: casi siempre hay una forma de adaptar el show.
        </p>
      </div>

      <div className="contratacion-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          La experiencia en vivo
        </div>
        <div className="experiencia-layout">
          <div className="experiencia-foto">
            {fotoError ? (
              <span className="experiencia-foto-fallback">
                La banda en la sala de ensayo
              </span>
            ) : (
              <img
                src="/images/banda-ensayo.jpg"
                alt="Antónica junto a su banda en la sala de ensayo, en Formosa"
                loading="lazy"
                onError={() => setFotoError(true)}
              />
            )}
          </div>
          <div>
            <p className="body-copy">
              Cada escenario es distinto, y por eso la puesta se arma según lo
              que el evento pueda ofrecer. Si tu producción lo contempla, sumo
              pantalla con el logo, visuales animadas, cambios de clima e
              iluminación, vestuario, máquina de humo y escenografía — siempre
              que el evento contemple estos recursos.
            </p>
            <p className="body-copy">
              El repertorio es mixto y el show se adapta al ambiente, al
              horario y al público. Podés ver el listado completo de versiones
              en <a className="inline-link" href="#covers">Covers</a>.
            </p>
            <ul className="formato-list">
              <li>
                <strong>Repertorio:</strong> alrededor de la mitad de canciones
                propias y la otra mitad versiones nacionales e internacionales.
              </li>
              <li>
                <strong>Duración:</strong> puedo extender el show o dividirlo en
                dos sets. Los formatos y la duración base están en{' '}
                <a className="inline-link" href="#formatos">Formatos de show</a>.
              </li>
              <li>
                <strong>Público:</strong> una propuesta amplia, pensada para
                personas de 18 a 80 años.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="contratacion-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          Valor para tu evento
        </div>
        <p className="body-copy">
          Cuando confirmo una fecha, la difusión no termina en el flyer: me
          involucro en comunicar el evento y en que llegue a la gente.
        </p>
        <ul className="formato-list formato-list-columns">
          {difusion.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="contratacion-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          Condiciones
        </div>
        <p className="body-copy">
          Los valores son orientativos y se ajustan según la fecha, el formato,
          la cantidad de sets, la ciudad, los requerimientos técnicos y las
          condiciones de producción.
        </p>
        <div className="price-grid">
          <div className="price-card">
            <span className="price-label">Con sonido del evento</span>
            <div className="price-amount">$800.000 — $1.000.000</div>
            <p>
              El evento aporta un sistema de sonido adecuado y cumple con la
              lista de requerimientos técnicos.
            </p>
          </div>
          <div className="price-card price-card-featured">
            <span className="price-label">Con sonido propio</span>
            <div className="price-amount">$1.000.000 — $2.000.000</div>
            <p>
              Incluye la presentación con el sistema de sonido de Antónica.
            </p>
          </div>
        </div>
        <ul className="formato-list formato-list-consideraciones">
          {condiciones.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="contratacion-block rider-block">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          Rider técnico
        </div>
        <p className="body-copy">
          El rider completo lo envío por separado al equipo de producción y de
          sonido. Este es el resumen.
        </p>
        <div className="info-grid">
          {rider.map((bloque) => (
            <div className="info-card" key={bloque.titulo}>
              <h3>{bloque.titulo}</h3>
              <ul className="formato-list">
                {bloque.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a
          className="listen-btn"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
        >
          Solicitar rider completo
        </a>
      </div>
    </section>
  );
}
