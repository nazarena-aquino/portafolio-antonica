const formatos = [
    {
      nombre: 'Show en Formato Acústico',
      duracion: '45 min – 1 hora (ajustable)',
      descripcion:
        'Una propuesta versátil e íntima, ideal para eventos sociales, recepciones, restaurantes, celebraciones y espacios corporativos que buscan un ambiente elegante y cercano.',
      musical: [
        'Instrumento principal: teclado o guitarra',
        'Percusión: batería o set de percusión',
        'Voz principal',
      ],
      backline: [
        '2 monitores de piso',
        '2 micrófonos para voz',
        '3 micrófonos para percusión',
        '2 cajas activas',
        'Consola de sonido de 8 canales',
        '3 líneas de entrada (guitarra, teclado, voz)',
      ],
      nota:
        'La configuración definitiva puede variar según el instrumento seleccionado, las características del lugar y las condiciones técnicas disponibles.',
    },
    {
      nombre: 'Show con Banda Completa',
      duracion: '45 min – 1 hora (ajustable)',
      descripcion:
        'Una experiencia de mayor despliegue y energía, pensada para eventos que requieren una presentación en vivo más robusta, dinámica y envolvente.',
      musical: [
        'Batería: base rítmica principal',
        'Bajo: soporte armónico y rítmico',
        'Guitarra: acompañamiento y elementos melódicos',
        'Teclado: arreglos armónicos y texturas',
        'Voz principal',
        'Instrumento adicional (a solicitud del cliente)',
      ],
      backline: [
        '2 monitores de piso',
        '5 entradas para monitoreo In-Ear',
        '3 micrófonos para voces',
        '6 micrófonos para batería acústica',
        '3 líneas directas (teclado, bajo, batería)',
        'Consola potenciada de 12 o 24 canales',
        'Sistema principal: 2 columnas de cajas activas',
        'Cobertura de frecuencias: agudos, medios y graves',
      ],
      nota:
        'El sistema de sonido debe contar con la potencia y cobertura adecuadas para el lugar del evento, garantizando una reproducción clara y equilibrada de graves, medios y agudos.',
    },
  ];
  
  const consideraciones = [
    'La duración, el repertorio, la configuración instrumental y la incorporación de músicos o instrumentos adicionales se coordinan previamente conmigo.',
    'Los requerimientos técnicos se confirman de acuerdo con el tamaño del lugar del evento, el número de asistentes, la ubicación del escenario y las condiciones de montaje disponibles.',
    'Para una producción óptima, recomiendo una revisión técnica previa al evento, definiendo con anticipación la distribución del escenario, las posiciones de monitoreo, las entradas de consola y las necesidades de conexión.',
  ];
  
  export default function Formatos() {
    return (
      <section className="formatos" id="formatos">
        <div className="section-head">
          <div className="eyebrow">Para tu evento</div>
          <h2>Formatos de show</h2>
          <p className="covers-intro">
            Tengo dos formatos de presentación, pensados para adaptarse a
            distintos tipos de eventos y espacios. Ambos pueden ajustarse en
            duración y repertorio según lo que necesites.
          </p>
        </div>
  
        <div className="formatos-grid">
          {formatos.map((f) => (
            <div className="formato-card" key={f.nombre}>
              <span className="formato-duracion">{f.duracion}</span>
              <h3>{f.nombre}</h3>
              <p>{f.descripcion}</p>
  
              <div className="formato-subhead">Formato musical</div>
              <ul className="formato-list">
                {f.musical.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
  
              <div className="formato-subhead">Backline y sonido</div>
              <ul className="formato-list">
                {f.backline.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
  
              <p className="formato-nota">{f.nota}</p>
            </div>
          ))}
        </div>
  
        <div className="formatos-consideraciones">
          <div className="eyebrow" style={{ marginBottom: '1rem' }}>
            Consideraciones generales
          </div>
          <ul className="formato-list formato-list-consideraciones">
            {consideraciones.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </section>
    );
  }