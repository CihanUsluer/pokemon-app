import { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPokemonDetail, clearSelectedPokemon } from '../redux/pokemonSlice';
import PokemonDetail from '../components/PokemonDetail';
import LoadingSpinner from '../components/LoadingSpinner';

const PokemonDetailPage = () => {
  const { name } = useParams();
  const dispatch = useDispatch();
  const { selectedPokemon, loading, error } = useSelector((state) => state.pokemon);

  useEffect(() => {
    if (name) {
      dispatch(fetchPokemonDetail(name));
    }

    // Component bağlantısı kesilirse seçili pokemon'u temizle
    return () => {
      dispatch(clearSelectedPokemon());
    };
  }, [name, dispatch]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    // Hata varsa listeye yönlendir
    return <Navigate to="/pokemon" replace />;
  }

  if (!selectedPokemon) {
    return <LoadingSpinner />;
  }

  return <PokemonDetail pokemon={selectedPokemon} />;
};

export default PokemonDetailPage;