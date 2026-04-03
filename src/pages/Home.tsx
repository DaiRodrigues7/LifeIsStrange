import React, { useState } from 'react';
import VideoIntro from '../components/VideoIntro';
import './Home.css';

interface CardData {
  id: number;
  image: string;
  alt: string;
  title: string;
  description: string;
  buttonText: string;
}

const Home: React.FC = () => {
  const [showVideo, setShowVideo] = useState(true);

  const cards: CardData[] = [
    {
      id: 1,
      image: '/src/assets/images/simbolos.jpg',
      alt: 'Simbolismo em Life is Strange',
      title: 'CURIOSIDADES',
      description: 'Destaques e análises exclusivas sobre o jogo.',
      buttonText: 'LER CAPA',
    },
    {
      id: 2,
      image: '/src/assets/images/lis-reunion.jpg',
      alt: 'Novo LIS',
      title: 'ÚLTIMAS NOTÍCIAS',
      description: 'Novidades, atualizações e rumores sobre o universo do jogo.',
      buttonText: 'LEIA MAIS',
    },
    {
      id: 3,
      image: '/src/assets/images/maxchloe1.jpeg',
      alt: 'Personagens de Life is Strange',
      title: 'PERSONAGENS',
      description: 'Conheça os protagonistas e personagens marcantes.',
      buttonText: 'SAIBA MAIS',
    },
  ];

  const handleVideoEnd = () => {
    setShowVideo(false);
  };

  return (
    <div className="home-page">
      {showVideo && <VideoIntro onVideoEnd={handleVideoEnd} />}

      {/* HEADER */}
      <header className="navbar">
        <nav>
          <ul className="nav-left">
            <li>Início</li>
            <li>Notícias</li>
            <li>Personagens</li>
            <li>Galeria</li>
            <li>Fórum</li>
          </ul>

          <ul className="nav-right">
            <li className="btn-outline">Login</li>
            <li className="btn-solid">Cadastro</li>
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            LIFE <span>IS</span> STRANGE
          </h1>
          <h2>REVIVA A HISTÓRIA</h2>
          <p>
            Explore o mundo de Arcadia Bay e descubra
            <br />
            os segredos de Life is Strange.
          </p>
          <button>SAIBA MAIS</button>
        </div>
      </section>

      {/* CARDS */}
      <section className="cards-bg">
        <div className="cards">
          {cards.map((card) => (
            <div key={card.id} className="card">
              <div className="card-image">
                <img src={card.image} alt={card.alt} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <button>{card.buttonText}</button>
            </div>
          ))}
        </div>
      </section>

      {/* DESTAQUE */}
      <section className="highlight">
        <div className="highlight-content">
          <h2>O MISTÉRIO DE ARCADIA BAY</h2>
          <p>Desvende mistérios, escolha seu caminho e altere o destino.</p>
          <button>CONFIRA</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="social">
          <span>SITE OFICIAL</span>
          <span>TWITTER</span>
          <span>INSTAGRAM</span>
        </div>

        <div className="footer-links">
          <a href="#">Sobre</a>
          <a href="#">Contato</a>
          <a href="#">Política de Privacidade</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
