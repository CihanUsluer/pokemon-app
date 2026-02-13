import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import '../styles/PokemonDetail.css';

const PokemonDetail = ({ pokemon }) => {
  const navigate = useNavigate();

  // Animasyonlu GIF 
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon.id}.gif`;

  return (
    <div className="pokemon-detail-container">
      <button className="back-button" onClick={() => navigate('/pokemon')}>
        ← Listeye Dön
      </button>

      <div className="pokemon-detail-card">
        <div className="pokemon-detail-header">
          <h1 className="pokemon-detail-name">
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </h1>
          <span className="pokemon-detail-id">#{pokemon.id.toString().padStart(3, '0')}</span>
        </div>

        <div className="pokemon-detail-image">
          <img
            src={imageUrl}
            alt={pokemon.name}
            onError={(e) => {
              // GIF yüklenmezse official artwork göster
              e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
            }}
          />
        </div>

        <div className="pokemon-detail-info">
          <div className="info-section">
            <h3>Temel Bilgiler</h3>
            <p><strong>Boy:</strong> {pokemon.height / 10} m</p>
            <p><strong>Ağırlık:</strong> {pokemon.weight / 10} kg</p>
          </div>

          <div className="info-section">
            <h3>Tipler</h3>
            <div className="types-container">
              {pokemon.types.map((type) => (
                <span key={type.type.name} className={`type-badge ${type.type.name}`}>
                  {type.type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h3>Yetenekler</h3>
            <div className="abilities-container">
              {pokemon.abilities.map((ability) => (
                <span key={ability.ability.name} className="ability-badge">
                  {ability.ability.name.replace('-', ' ')}
                </span>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h3>İstatistikler</h3>
            <div className="stats-container">
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name} className="stat-item">
                  <span className="stat-name">{stat.stat.name}:</span>
                  <div className="stat-bar-container">
                    <div 
                      className="stat-bar" 
                      style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                    ></div>
                  </div>
                  <span className="stat-value">{stat.base_stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

PokemonDetail.propTypes = {
  pokemon: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    height: PropTypes.number.isRequired,
    weight: PropTypes.number.isRequired,
    types: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
      })
    ).isRequired,
    abilities: PropTypes.arrayOf(
      PropTypes.shape({
        ability: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
      })
    ).isRequired,
    stats: PropTypes.arrayOf(
      PropTypes.shape({
        base_stat: PropTypes.number.isRequired,
        stat: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
      })
    ).isRequired,
  }).isRequired,
};

export default PokemonDetail;
