import React from 'react';
import './Footer.css';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={className}>
      <div className="footer-content">
        <div className="social">
          <span>SITE OFICIAL</span>
          <span>TWITTER</span>
          <span>INSTAGRAM</span>
        </div>

        <div className="footer-links">
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
          <a href="#privacidade">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
