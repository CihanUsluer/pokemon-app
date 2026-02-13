import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPokemonList, setSearchTerm } from '../redux/pokemonSlice';
import PokemonCard from '../components/PokemonCard';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/PokemonList.css';

const PokemonList = () => {
  const dispatch = useDispatch();
  const { filteredList, loading, error, searchTerm } = useSelector((state) => state.pokemon);

  useEffect(() => {
    // Sayfa yüklendiğinde pokemon listesi gelir
    dispatch(fetchPokemonList());
  }, [dispatch]);

  const handleSearch = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Hata Oluştu!</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="pokemon-list-container">
      <header className="pokemon-list-header">
        {/* Pokemon Logo */}
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/International_Pok%C3%A9mon_logo.svg/1200px-International_Pok%C3%A9mon_logo.svg.png" 
          alt="Pokemon Logo" 
          className="pokemon-logo"
        />
        
        {/* Evrensel Arama Kutusu (Bonus için) */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Pokemon ara..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </header>

      <div className="pokemon-grid">
        {filteredList.length > 0 ? (
          filteredList.map((pokemon) => (
            <PokemonCard key={pokemon.name} pokemon={pokemon} />
          ))
        ) : (
          <div className="no-results">
            <p>Pokemon bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PokemonList;