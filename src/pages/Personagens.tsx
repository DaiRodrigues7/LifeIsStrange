import React from 'react';
import './Personagens.css';

interface Character {
  id: number;
  name: string;
  role: string;
  description: string;
  abilities: string[];
  image: string;
  featured?: boolean;
}

const Personagens: React.FC = () => {
  const characters: Character[] = [
    {
      id: 1,
      name: "Max Caulfield",
      role: "Protagonista Principal",
      description: "Uma fotógrafa aspirante que descobre a habilidade de voltar no tempo e mudar o destino.",
      abilities: ["Viagem no tempo", "Fotografia", "Intuição"],
      image: "/src/assets/images/max-caulfield.jpg",
      featured: true
    },
    {
      id: 2,
      name: "Chloe Price",
      role: "Melhor Amiga",
      description: "Rebelde e leal, Chloe é a catalisadora de muitas das aventuras de Max em Arcadia Bay.",
      abilities: ["Determinação", "Lealdade", "Coragem"],
      image: "/src/assets/images/chloe-price.jpg"
    },
    {
      id: 3,
      name: "Rachel Amber",
      role: "Figura Central",
      description: "A garota desaparecida cujo mistério move a trama principal de Life is Strange.",
      abilities: ["Carisma", "Talentos artísticos", "Influência"],
      image: "/src/assets/images/rachel-amber.jpg"
    },
    {
      id: 4,
      name: "Victoria Chase",
      role: "Rival/Aliada",
      description: "Estudante ambiciosa que evolui de rival para potencial aliada dependendo das escolhas.",
      abilities: ["Liderança", "Ambição", "Fotografia"],
      image: "/src/assets/images/victoria-chase.jpg"
    },
    {
      id: 5,
      name: "Nathan Prescott",
      role: "Antagonista Complexo",
      description: "Herdeiro da família Prescott com problemas psicológicos e segredos sombrios.",
      abilities: ["Recursos", "Inteligência", "Vulnerabilidade"],
      image: "/src/assets/images/nathan-prescott.jpg"
    },
    {
      id: 6,
      name: "Mark Jefferson",
      role: "Professor/Antagonista",
      description: "Professor de fotografia respeitado com um lado sombrio e perigoso.",
      abilities: ["Manipulação", "Conhecimento", "Influência"],
      image: "/src/assets/images/mark-jefferson.jpg"
    },
    {
      id: 7,
      name: "David Madsen",
      role: "Segurança Escolar",
      description: "Pai de Joyce e padrasto de Chloe, um ex-militar com métodos controversos.",
      abilities: ["Proteção", "Investigação", "Experiência militar"],
      image: "/src/assets/images/david-madsen.jpg"
    },
    {
      id: 8,
      name: "Joyce Price",
      role: "Mãe de Chloe",
      description: "Mãe preocupada que trabalha no Two Whales Diner e enfrenta dificuldades familiares.",
      abilities: ["Resiliência", "Amor maternal", "Força"],
      image: "/src/assets/images/joyce-price.jpg"
    }
  ];

  const featuredCharacter = characters.find(char => char.featured);
  const regularCharacters = characters.filter(char => !char.featured);

  return (
    <div className="personagens-page">
      <div className="page-content">
        <h1 className="page-title">PERSONAGENS</h1>
        
        {/* Featured Character */}
        {featuredCharacter && (
          <div className="featured-character">
            <div className="character-image">
              <img src={featuredCharacter.image} alt={featuredCharacter.name} />
            </div>
            <div className="character-info">
              <h2>{featuredCharacter.name}</h2>
              <span className="role">{featuredCharacter.role}</span>
              <p className="description">{featuredCharacter.description}</p>
              <div className="abilities">
                <h3>Habilidades Especiais</h3>
                <div className="ability-tags">
                  {featuredCharacter.abilities.map((ability, index) => (
                    <span key={index} className="ability-tag">{ability}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Characters Grid */}
        <div className="characters-grid">
          {regularCharacters.map((character) => (
            <article key={character.id} className="character-card">
              <div className="character-image">
                <img src={character.image} alt={character.name} />
              </div>
              <div className="character-content">
                <h3>{character.name}</h3>
                <span className="role">{character.role}</span>
                <p className="description">{character.description}</p>
                <div className="abilities">
                  <div className="ability-tags">
                    {character.abilities.map((ability, index) => (
                      <span key={index} className="ability-tag">{ability}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Character Relationships */}
        <section className="relationships">
          <h2>Relacionamentos e Conexões</h2>
          <div className="relationship-grid">
            <div className="relationship-card">
              <h3>Max & Chloe</h3>
              <p>Laços de amizade que transcendem o tempo e o espaço, formando o coração emocional da história.</p>
            </div>
            <div className="relationship-card">
              <h3>Chloe & Rachel</h3>
              <p>Uma conexão intensa e transformadora que define o passado e presente de Arcadia Bay.</p>
            </div>
            <div className="relationship-card">
              <h3>Max & Victoria</h3>
              <p>Rivalidade que evolui para respeito mútuo, mostrando crescimento e mudança de perspectiva.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Personagens;
