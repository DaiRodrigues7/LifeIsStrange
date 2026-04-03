import React, { useState } from 'react';
import './Galeria.css';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  featured?: boolean;
}

const Galeria: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Arcadia Bay - Nascer do Sol",
      category: "cenarios",
      image: "/src/assets/gallery/arcadia-sunrise.jpg",
      description: "O famoso píer de Arcadia Bay ao nascer do sol, símbolo de esperança e novos começos.",
      featured: true
    },
    {
      id: 2,
      title: "Max e Chloe - Momento de Amizade",
      category: "personagens",
      image: "/src/assets/gallery/max-chloe-friendship.jpg",
      description: "Um raro momento de conexão entre as protagonistas, capturando a essência de sua amizade."
    },
    {
      id: 3,
      title: "Blackwell Academy",
      category: "cenarios",
      image: "/src/assets/gallery/blackwell-academy.jpg",
      description: "A icônica academia onde grande parte da história se desenrola."
    },
    {
      id: 4,
      title: "Rachel Amber - Polaroid",
      category: "personagens",
      image: "/src/assets/gallery/rachel-polaroid.jpg",
      description: "A famosa polaroid de Rachel, um dos itens mais importantes da narrativa."
    },
    {
      id: 5,
      title: "Two Whales Diner",
      category: "cenarios",
      image: "/src/assets/gallery/two-whales-diner.jpg",
      description: "O restaurante local onde muitos segredos são revelados."
    },
    {
      id: 6,
      title: "Nathan Prescott - Conflito Interno",
      category: "personagens",
      image: "/src/assets/gallery/nathan-torment.jpg",
      description: "A representação visual do tormento interno de Nathan Prescott."
    },
    {
      id: 7,
      title: "Borboleta Azul",
      category: "simbolos",
      image: "/src/assets/gallery/blue-butterfly.jpg",
      description: "O símbolo mais importante do jogo, representando mudança e transformação."
    },
    {
      id: 8,
      title: "Floresta de Arcadia Bay",
      category: "cenarios",
      image: "/src/assets/gallery/arcadia-forest.jpg",
      description: "A misteriosa floresta que esconde muitos segredos."
    },
    {
      id: 9,
      title: "Diário de Max",
      category: "simbolos",
      image: "/src/assets/gallery/max-diary.jpg",
      description: "O diário onde Max registra seus pensamentos e descobertas."
    },
    {
      id: 10,
      title: "Victoria Chase - Arte",
      category: "personagens",
      image: "/src/assets/gallery/victoria-art.jpg",
      description: "O lado artístico de Victoria, mostrando sua complexidade."
    },
    {
      id: 11,
      title: "Tornado - Destino",
      category: "simbolos",
      image: "/src/assets/gallery/tornado-destiny.jpg",
      description: "O tornado que representa o destino e as consequências das escolhas."
    },
    {
      id: 12,
      title: "Praia de Arcadia Bay",
      category: "cenarios",
      image: "/src/assets/gallery/arcadia-beach.jpg",
      description: "A praia onde muitos momentos importantes acontecem."
    }
  ];

  const categories = [
    { id: 'all', label: 'Todas' },
    { id: 'cenarios', label: 'Cenários' },
    { id: 'personagens', label: 'Personagens' },
    { id: 'simbolos', label: 'Símbolos' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const featuredItem = galleryItems.find(item => item.featured);

  const openModal = (item: GalleryItem) => {
    setSelectedImage(item);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="galeria-page">
      <div className="page-content">
        <h1 className="page-title">GALERIA</h1>
        
        {/* Featured Image */}
        {featuredItem && (
          <div className="featured-image" onClick={() => openModal(featuredItem)}>
            <div className="featured-overlay">
              <img src={featuredItem.image} alt={featuredItem.title} />
              <div className="featured-info">
                <span className="category-badge">{featuredItem.category}</span>
                <h2>{featuredItem.title}</h2>
                <p>{featuredItem.description}</p>
                <button className="view-fullscreen">VER EM TELA CHEIA</button>
              </div>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="category-filter">
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="gallery-item"
              onClick={() => openModal(item)}
            >
              <div className="image-container">
                <img src={item.image} alt={item.title} />
                <div className="image-overlay">
                  <span className="category">{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for fullscreen view */}
        {selectedImage && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-modal" onClick={closeModal}>×</button>
              <div className="modal-image">
                <img src={selectedImage.image} alt={selectedImage.title} />
              </div>
              <div className="modal-info">
                <span className="category-badge">{selectedImage.category}</span>
                <h2>{selectedImage.title}</h2>
                <p>{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Polaroid Section */}
        <section className="polaroid-section">
          <h2>Polaroids Colecionáveis</h2>
          <div className="polaroid-grid">
            <div className="polaroid">
              <img src="/src/assets/gallery/polaroid1.jpg" alt="Polaroid 1" />
              <div className="polaroid-caption">Primeiro encontro</div>
            </div>
            <div className="polaroid">
              <img src="/src/assets/gallery/polaroid2.jpg" alt="Polaroid 2" />
              <div className="polaroid-caption">Momento raro</div>
            </div>
            <div className="polaroid">
              <img src="/src/assets/gallery/polaroid3.jpg" alt="Polaroid 3" />
              <div className="polaroid-caption">Segredo revelado</div>
            </div>
            <div className="polaroid">
              <img src="/src/assets/gallery/polaroid4.jpg" alt="Polaroid 4" />
              <div className="polaroid-caption">Último adeus</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Galeria;
