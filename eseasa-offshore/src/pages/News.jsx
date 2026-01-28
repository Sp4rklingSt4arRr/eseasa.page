export default function News() {
  return (
    <section className="container">
      <h2>Noticias y Actualizaciones</h2>

      <div className="news-grid">
        <article className="card">
          <div className="card-image">📰</div>
          <div className="card-content">
            <h3>Nueva operación en el Golfo de México</h3>
            <p>
              ESEASA Offshore expande sus operaciones con nuevas plataformas 
              de producción en aguas profundas del Golfo de México.
            </p>
            <p className="card-date">15 de Enero, 2026</p>
          </div>
        </article>

        <article className="card">
          <div className="card-image">🏆</div>
          <div className="card-content">
            <h3>Certificación ISO 45001</h3>
            <p>
              La empresa obtiene la certificación internacional en seguridad
              y salud ocupacional ISO 45001:2018.
            </p>
            <p className="card-date">10 de Enero, 2026</p>
          </div>
        </article>

        <article className="card">
          <div className="card-image">🚢</div>
          <div className="card-content">
            <h3>Nueva flota de embarcaciones</h3>
            <p>
              Incorporación de 3 nuevas embarcaciones de última generación
              para servicios de transporte offshore.
            </p>
            <p className="card-date">5 de Enero, 2026</p>
          </div>
        </article>
      </div>
    </section>
  );
}
