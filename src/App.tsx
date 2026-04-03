import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Noticias from './pages/Noticias';
import Personagens from './pages/Personagens';
import Galeria from './pages/Galeria';
import Forum from './pages/Forum';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/personagens" element={<Personagens />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/forum" element={<Forum />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
