import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import '../styles/PokemonCard.css';

const PokemonCard = ({ pokemon }) => {
  // Pokemon ID'sini URL'den çıkar
  const pokemonId = pokemon.url.split('/').filter(Boolean).pop();
  
  // Animasyonlu GIF 
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemonId}.gif`;

  return (
    <Link to={`/pokemon/${pokemon.name}`} className="pokemon-card-link">
      <div className="pokemon-card">
        <div className="pokemon-image-container">
          <img
            src={imageUrl}
            alt={pokemon.name}
            onError={(e) => {
              // GIF yüklenmezse PNG olarak göster
              e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
            }}
          />
        </div>
        <div className="pokemon-info">
          <span className="pokemon-id">#{pokemonId.padStart(3, '0')}</span>
          <h3 className="pokemon-name">
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </h3>
        </div>
      </div>
    </Link>
  );
};

PokemonCard.propTypes = {
  pokemon: PropTypes.shape({
    name: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
  }).isRequired,
};

export default PokemonCard;