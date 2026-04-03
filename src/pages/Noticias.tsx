import React from 'react';
import './Noticias.css';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
}

const Noticias: React.FC = () => {
  const newsItems: NewsItem[] = [
    {
      id: 1,
      title: "Life is Strange: True Colors ganha expansão 'Wavelengths'",
      excerpt: "Nova expansão traz Steph Gingrich como protagonista em uma história independente sobre música e amizade.",
      date: "15 de março de 2026",
      category: "Notícias",
      image: "/src/assets/images/news1.jpg",
      featured: true
    },
    {
      id: 2,
      title: "Remaster de Life is Strange 1 confirmado para 2026",
      excerpt: "Deck Nine Games confirma remasterização completa com gráficos aprimorados e conteúdo extra.",
      date: "10 de março de 2026",
      category: "Anúncios",
      image: "/src/assets/images/news2.jpg"
    },
    {
      id: 3,
      title: "Comunidade faz campanha por Life is Strange 3",
      excerpt: "Fãs iniciam movimento nas redes sociais pedindo continuação da franquia principal.",
      date: "5 de março de 2026",
      category: "Comunidade",
      image: "/src/assets/images/news3.jpg"
    },
    {
      id: 4,
      title: "Nova trilha sonora inspirada em Arcadia Bay",
      excerpt: "Artistas independentes lançam álbum com músicas que capturam a essência do jogo.",
      date: "28 de fevereiro de 2026",
      category: "Música",
      image: "/src/assets/images/news4.jpg"
    },
    {
      id: 5,
      title: "Análise: O impacto de Life is Strange nos jogos narrativos",
      excerpt: "Como a franquia revolucionou a forma de contar histórias interativas.",
      date: "20 de fevereiro de 2026",
      category: "Análises",
      image: "/src/assets/images/news5.jpg"
    },
    {
      id: 6,
      title: "Mods criam cenários inéditos para Life is Strange 2",
      excerpt: "Comunidade de modders expande o universo com novas histórias e personagens.",
      date: "15 de fevereiro de 2026",
      category: "Mods",
      image: "/src/assets/images/news6.jpg"
    }
  ];

  const featuredNews = newsItems.find(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  return (
    <div className="noticias-page">
      <div className="page-content">
        <h1 className="page-title">NOTÍCIAS</h1>
        
        {/* Featured News */}
        {featuredNews && (
          <div className="featured-news">
            <div className="featured-image">
              <img src={featuredNews.image} alt={featuredNews.title} />
            </div>
            <div className="featured-content">
              <span className="category">{featuredNews.category}</span>
              <h2>{featuredNews.title}</h2>
              <p className="excerpt">{featuredNews.excerpt}</p>
              <p className="date">{featuredNews.date}</p>
              <button className="read-more">LER MATÉRIA COMPLETA</button>
            </div>
          </div>
        )}

        {/* Regular News Grid */}
        <div className="news-grid">
          {regularNews.map((news) => (
            <article key={news.id} className="news-card">
              <div className="news-image">
                <img src={news.image} alt={news.title} />
              </div>
              <div className="news-content">
                <span className="category">{news.category}</span>
                <h3>{news.title}</h3>
                <p className="excerpt">{news.excerpt}</p>
                <p className="date">{news.date}</p>
                <button className="read-more">LER MAIS</button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="load-more-container">
          <button className="load-more">CARREGAR MAIS NOTÍCIAS</button>
        </div>
      </div>
    </div>
  );
};

export default Noticias;
