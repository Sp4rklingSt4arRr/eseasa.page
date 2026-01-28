export default function NewsSidebar() {
  const newsItems = [
    {
      id: 1,
      title: "Nueva plataforma offshore en operación",
      date: "15 Ene 2026",
      image: "https://via.placeholder.com/300x200/1e3a5f/ffffff?text=Noticia+1",
      excerpt: "Iniciamos operaciones en nuestra nueva plataforma..."
    },
    {
      id: 2,
      title: "Certificación internacional obtenida",
      date: "10 Ene 2026",
      image: "https://via.placeholder.com/300x200/1e3a5f/ffffff?text=Noticia+2",
      excerpt: "Orgullosamente certificados bajo estándares ISO..."
    },
    {
      id: 3,
      title: "Expansión de servicios logísticos",
      date: "5 Ene 2026",
      image: null,
      excerpt: "Ampliamos nuestra capacidad operativa en la región..."
    },
    {
      id: 4,
      title: "Nuevas vacantes disponibles",
      date: "1 Ene 2026",
      image: "https://via.placeholder.com/300x200/1e3a5f/ffffff?text=Noticia+4",
      excerpt: "Buscamos talento para unirse a nuestro equipo..."
    }
  ];

  return (
    <aside className="news-sidebar">
      <h3>📰 Noticias Recientes</h3>
      <div className="news-cards">
        {newsItems.map((news) => (
          <div key={news.id} className="news-card">
            {news.image && (
              <img src={news.image} alt={news.title} className="news-image" />
            )}
            <div className="news-content">
              <span className="news-date">{news.date}</span>
              <h4>{news.title}</h4>
              <p>{news.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}