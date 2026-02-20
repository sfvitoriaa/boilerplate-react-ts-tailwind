import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home';
import Sobre from './pages/sobre';
import Servicos from './pages/servicos';
import Portfolio from './pages/portfolio';
import Contato from './pages/contato';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#fafafa' }}>
        
        <nav style={{ 
          backgroundColor: '#4771b1', 
          padding: '15px 40px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <span style={{ color: 'white', fontWeight: 'bold' }}>Sistema<span style={{color: '#f59e0b'}}>.</span></span>
          
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Início</Link>
            <Link to="/sobre" style={{ color: 'white', textDecoration: 'none' }}>Sobre</Link>
            <Link to="/servicos" style={{ color: 'white', textDecoration: 'none' }}>Serviços</Link>
            <Link to="/portfolio" style={{ color: 'white', textDecoration: 'none' }}>Portfólio</Link>
            <Link to="/contato" style={{ color: 'white', textDecoration: 'none' }}>Contato</Link>
          </div>
        </nav>

       
        <main style={{ padding: '60px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ 
            backgroundColor: 'white', 
            padding: '40px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            width: '100%',
            maxWidth: '600px'
          }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/servicos" element={<Servicos />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contato" element={<Contato />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;