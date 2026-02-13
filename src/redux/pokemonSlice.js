import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPokemonList, getPokemonDetail } from '../services/pokemonApi';

// Pokemon listesini getiriyor (async)
export const fetchPokemonList = createAsyncThunk(
  'pokemon/fetchList',
  async () => {
    const data = await getPokemonList();
    return data;
  }
);

// Pokemon detayını getirir (async)
export const fetchPokemonDetail = createAsyncThunk(
  'pokemon/fetchDetail',
  async (name) => {
    const data = await getPokemonDetail(name);
    return data;
  }
);

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState: {
    list: [],
    filteredList: [],
    selectedPokemon: null,
    loading: false,
    error: null,
    searchTerm: '',
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      // Arama filtresi
      if (action.payload === '') {
        state.filteredList = state.list;
      } else {
        state.filteredList = state.list.filter((pokemon) =>
          pokemon.name.toLowerCase().includes(action.payload.toLowerCase())
        );
      }
    },
    clearSelectedPokemon: (state) => {
      state.selectedPokemon = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Pokemon listesi
      .addCase(fetchPokemonList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemonList.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
        state.filteredList = action.payload;
      })
      .addCase(fetchPokemonList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Pokemon detayı
      .addCase(fetchPokemonDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemonDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPokemon = action.payload;
      })
      .addCase(fetchPokemonDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSearchTerm, clearSelectedPokemon } = pokemonSlice.actions;
export default pokemonSlice.reducer;