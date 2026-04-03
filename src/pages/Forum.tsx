import React, { useState } from 'react';
import './Forum.css';

interface ForumPost {
  id: number;
  title: string;
  author: string;
  avatar: string;
  category: string;
  content: string;
  replies: number;
  views: number;
  lastActivity: string;
  pinned?: boolean;
  locked?: boolean;
  tags: string[];
}

interface ForumCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  postCount: number;
}

const Forum: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'posts' | 'categories'>('posts');

  const categories: ForumCategory[] = [
    {
      id: 'geral',
      name: 'Discussões Gerais',
      description: 'Conversas sobre todos os aspectos do universo Life is Strange',
      icon: '💬',
      color: '#8b1e1e',
      postCount: 1234
    },
    {
      id: 'teorias',
      name: 'Teorias e Especulações',
      description: 'Compartilhe suas teorias sobre a trama e personagens',
      icon: '🔍',
      color: '#a72828',
      postCount: 856
    },
    {
      id: 'fan-art',
      name: 'Fan Art & Criatividade',
      description: 'Mostre suas criações artísticas inspiradas no jogo',
      icon: '🎨',
      color: '#4a7c59',
      postCount: 432
    },
    {
      id: 'gameplay',
      name: 'Gameplay & Dicas',
      description: 'Dicas, truques e discussões sobre jogabilidade',
      icon: '🎮',
      color: '#2c5f2d',
      postCount: 678
    },
    {
      id: 'off-topic',
      name: 'Off-Topic',
      description: 'Assuntos variados e conversas casuais',
      icon: '☕',
      color: '#666666',
      postCount: 2341
    }
  ];

  const posts: ForumPost[] = [
    {
      id: 1,
      title: "A verdadeira identidade da borboleta azul - Análise completa",
      author: "MaxFan2023",
      avatar: "/src/assets/forum/avatars/maxfan.jpg",
      category: "teorias",
      content: "Depois de replayar o jogo 5 vezes, encontrei padrões que podem mudar tudo...",
      replies: 45,
      views: 1234,
      lastActivity: "Há 2 horas",
      pinned: true,
      tags: ["teoria", "borboleta", "simbolismo"]
    },
    {
      id: 2,
      title: "Fan Art: Minha versão de Arcadia Bay em aquarela",
      author: "ArtistaLIS",
      avatar: "/src/assets/forum/avatars/artista.jpg",
      category: "fan-art",
      content: "Concluí minha pintura de Arcadia Bay! Levou 3 semanas, mas valeu a pena...",
      replies: 23,
      views: 567,
      lastActivity: "Há 5 horas",
      tags: ["fan-art", "aquarela", "arcadia-bay"]
    },
    {
      id: 3,
      title: "Todas as escolhas que realmente importam no final",
      author: "ChoiceMaster",
      avatar: "/src/assets/forum/avatars/choice.jpg",
      category: "gameplay",
      content: "Compilei uma lista completa de todas as decisões que afetam o final do jogo...",
      replies: 67,
      views: 2341,
      lastActivity: "Há 8 horas",
      tags: ["escolhas", "final", "gameplay"]
    },
    {
      id: 4,
      title: "Rachel Amber estava viva o tempo todo? Nova teoria",
      author: "DetectiveLIS",
      avatar: "/src/assets/forum/avatars/detective.jpg",
      category: "teorias",
      content: "Evidências encontradas sugerem que Rachel pode ter estado escondida...",
      replies: 89,
      views: 3456,
      lastActivity: "Há 12 horas",
      tags: ["rachel", "teoria", "conspiração"]
    },
    {
      id: 5,
      title: "Playlist oficial de Arcadia Bay - Músicas do jogo",
      author: "MusicLover",
      avatar: "/src/assets/forum/avatars/music.jpg",
      category: "geral",
      content: "Criei uma playlist com todas as músicas que aparecem no jogo...",
      replies: 34,
      views: 890,
      lastActivity: "Há 1 dia",
      tags: ["música", "playlist", "trilha-sonora"]
    },
    {
      id: 6,
      title: "Como conseguir todos os troféus de forma 100%",
      author: "TrophyHunter",
      avatar: "/src/assets/forum/avatars/trophy.jpg",
      category: "gameplay",
      content: "Guia completo para conseguir todas as conquistas do jogo...",
      replies: 12,
      views: 456,
      lastActivity: "Há 2 dias",
      locked: true,
      tags: ["troféus", "guia", "100%"]
    }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="forum-page">
      <div className="page-content">
        <h1 className="page-title">FÓRUM</h1>
        
        {/* Forum Stats */}
        <div className="forum-stats">
          <div className="stat-item">
            <span className="stat-number">15,234</span>
            <span className="stat-label">Membros</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">8,567</span>
            <span className="stat-label">Tópicos</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">45,678</span>
            <span className="stat-label">Mensagens</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">234</span>
            <span className="stat-label">Online Agora</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="forum-nav">
          <button 
            className={`nav-tab ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            Tópicos Recentes
          </button>
          <button 
            className={`nav-tab ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            Categorias
          </button>
        </div>

        {/* Categories View */}
        {activeTab === 'categories' && (
          <div className="categories-grid">
            {categories.map(category => (
              <div key={category.id} className="category-card">
                <div className="category-header">
                  <span className="category-icon" style={{ color: category.color }}>
                    {category.icon}
                  </span>
                  <div className="category-info">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                  <div className="category-stats">
                    <span className="post-count">{category.postCount}</span>
                    <span className="post-label">tópicos</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Posts View */}
        {activeTab === 'posts' && (
          <>
            {/* Category Filter */}
            <div className="category-filter">
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                <option value="all">Todas as Categorias</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <button className="new-topic-btn">NOVO TÓPICO</button>
            </div>

            {/* Posts List */}
            <div className="posts-list">
              {filteredPosts.map(post => (
                <article key={post.id} className="post-item">
                  <div className="post-avatar">
                    <img src={post.avatar} alt={post.author} />
                  </div>
                  <div className="post-content">
                    <div className="post-header">
                      <h3 className="post-title">
                        {post.pinned && <span className="pinned-icon">📌</span>}
                        {post.locked && <span className="locked-icon">🔒</span>}
                        {post.title}
                      </h3>
                      <div className="post-meta">
                        <span className="post-author">por {post.author}</span>
                        <span className="post-category">{post.category}</span>
                        <span className="post-time">{post.lastActivity}</span>
                      </div>
                    </div>
                    <p className="post-excerpt">{post.content}</p>
                    <div className="post-tags">
                      {post.tags.map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                      ))}
                    </div>
                    <div className="post-stats">
                      <span className="stat">💬 {post.replies} respostas</span>
                      <span className="stat">👁️ {post.views} visualizações</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="pagination">
              <button className="page-btn" disabled>← Anterior</button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-btn">...</button>
              <button className="page-btn">12</button>
              <button className="page-btn">Próximo →</button>
            </div>
          </>
        )}

        {/* Online Users */}
        <div className="online-users">
          <h3>Usuários Online</h3>
          <div className="users-list">
            <div className="user-item">
              <img src="/src/assets/forum/avatars/user1.jpg" alt="User" />
              <span>MaxFan2023</span>
            </div>
            <div className="user-item">
              <img src="/src/assets/forum/avatars/user2.jpg" alt="User" />
              <span>ChloeLover</span>
            </div>
            <div className="user-item">
              <img src="/src/assets/forum/avatars/user3.jpg" alt="User" />
              <span>ArcadiaExplorer</span>
            </div>
            <div className="user-item">
              <img src="/src/assets/forum/avatars/user4.jpg" alt="User" />
              <span>ButterflySeeker</span>
            </div>
            <div className="user-more">
              +230 outros
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forum;
