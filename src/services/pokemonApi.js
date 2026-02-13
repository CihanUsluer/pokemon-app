import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2';

// İlk 151 Pokemon'u getirir
export const getPokemonList = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=151`);
    return response.data.results;
  } catch (error) {
    console.error('Pokemon listesi alınamadı:', error);
    throw error;
  }
};

// Tek bir Pokemon'un detaylarını getiriyor
export const getPokemonDetail = async (name) => {
  try {
    const response = await axios.get(`${BASE_URL}/pokemon/${name}`);
    return response.data;
  } catch (error) {
    console.error(`${name} detayları alınamadı:`, error);
    throw error;
  }
};