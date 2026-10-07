import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const initialForm = {
  nombre: '',
  telefono: '',
  email: '',
};

export default function Libro() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | loading | ok | duplicate | error

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre || !form.telefono || !form.email) return;
    setStatus('loading');

    const { error } = await supabase.from('libro_avisos').insert([
      {
        nombre: form.nombre.trim(),
        telefono: form.telefono.trim(),
        email: form.email.trim(),
      },
    ]);

    if (!error) {
      setStatus('ok');
      setForm(initialForm);
    } else if (error.code === '23505') {
      // 23505 = violación de restricción "unique" en Postgres,
      // es decir: ese email ya estaba anotado antes.
      setStatus('duplicate');
    } else {
      setStatus('error');
    }
  }

  return (
    <section className="libro" id="libro">
      <div className="book-layout">
        <div>
          <span className="badge-soon">Reserva anticipada</span>
          <h2>El hilo invisible del linaje</h2>
          <p>
            Un libro sobre lo que heredamos sin saberlo — la memoria
            familiar como hilo que atraviesa generaciones y encuentra, en la
            palabra, otra forma de canción.
          </p>
          <p className="book-callout">
            Muy pronto publicaremos la fecha de lanzamiento para que seas de los
            primeros en adquirirlo al reservar.
          </p>
          <form className="reservation-card notify-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="telefono">Teléfono</label>
              <input
                id="telefono"
                type="tel"
                name="telefono"
                placeholder="Tu teléfono"
                value={form.telefono}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Reservando…' : 'Reservar mi ejemplar'}
            </button>
          </form>
          {status === 'ok' && (
            <div className="form-success">
              <span className="form-success-icon">✓</span>
              <div>
                <strong>¡Gracias por reservar!</strong>
                <p>Tu reserva quedó registrada. Te avisaremos cuando se publique la fecha de lanzamiento.</p>
              </div>
            </div>
          )}
          {status === 'duplicate' && (
            <div className="form-success">
              <span className="form-success-icon">✓</span>
              <div>
                <strong>Ya estás anotado/a</strong>
                <p>Ya tenés tu reserva registrada — te avisaremos apenas salga el libro.</p>
              </div>
            </div>
          )}
          {status === 'error' && (
            <div className="form-success form-success-error">
              <span className="form-success-icon">!</span>
              <div>
                <strong>Uy, algo falló</strong>
                <p>Hubo un problema. Probá de nuevo en un momento.</p>
              </div>
            </div>
          )}
        </div>
        <div className="cover">
          <img src="/images/portada-libro.png" alt="Tapa del libro El hilo invisible del linaje, de Antónica" />
        </div>
      </div>
    </section>
  );
}