import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PokemonList from './pages/PokemonList';
import PokemonDetailPage from './pages/PokemonDetailPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {/* Ana sayfa - Pokemon listesine yönlendir */}
          <Route path="/" element={<Navigate to="/pokemon" replace />} />
          
          {/* Pokemon listesi */}
          <Route path="/pokemon" element={<PokemonList />} />
          
          {/* Pokemon detay sayfası */}
          <Route path="/pokemon/:name" element={<PokemonDetailPage />} />
          
          {/* Bilinmeyen URL'ler - Pokemon listesine yönlendir */}
          <Route path="*" element={<Navigate to="/pokemon" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;