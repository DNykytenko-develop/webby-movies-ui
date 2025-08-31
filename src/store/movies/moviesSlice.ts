import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type SearchMode = 'title' | 'actor' | 'combined';

interface MoviesState {
  searchMode: SearchMode;
  searchValue: string;
  debouncedSearchValue: string;
  sortBy: 'id' | 'title' | 'year';
  sortOrder: 'ASC' | 'DESC';
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  isSearching: boolean;
}

const initialState: MoviesState = {
  searchMode: 'title',
  searchValue: '',
  debouncedSearchValue: '',
  sortBy: 'title',
  sortOrder: 'ASC',
  currentPage: 1,
  itemsPerPage: 10,
  totalItems: 0,
  isSearching: false,
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSearchMode: (state, action: PayloadAction<SearchMode>) => {
      state.searchMode = action.payload;
      state.searchValue = '';
      state.currentPage = 1;
    },

    setSearchValue: (state, action: PayloadAction<string>) => {
      state.searchValue = action.payload;
      state.currentPage = 1;
    },

    setDebouncedSearchValue: (state, action: PayloadAction<string>) => {
      state.debouncedSearchValue = action.payload;
      state.currentPage = 1;
      state.isSearching = action.payload.trim().length >= 2;
    },

    clearSearch: (state) => {
      state.searchValue = '';
      state.debouncedSearchValue = '';
      state.currentPage = 1;
      state.isSearching = false;
    },

    setIsSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload;
    },

    setSorting: (state, action: PayloadAction<{ sortBy: 'id' | 'title' | 'year'; sortOrder: 'ASC' | 'DESC' }>) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
      state.currentPage = 1;
    },

    toggleSortOrder: (state) => {
      state.sortOrder = state.sortOrder === 'ASC' ? 'DESC' : 'ASC';
      state.currentPage = 1;
    },

    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },

    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload;
      state.currentPage = 1;
    },

    setTotalItems: (state, action: PayloadAction<number>) => {
      state.totalItems = action.payload;
    },

    resetFilters: (state) => {
      state.searchMode = 'title';
      state.searchValue = '';
      state.debouncedSearchValue = '';
      state.sortBy = 'title';
      state.sortOrder = 'ASC';
      state.currentPage = 1;
      state.isSearching = false;
    },
  },
});

export const {
  setSearchMode,
  setSearchValue,
  setDebouncedSearchValue,
  clearSearch,
  setIsSearching,
  setSorting,
  toggleSortOrder,
  setCurrentPage,
  setItemsPerPage,
  setTotalItems,
  resetFilters,
} = moviesSlice.actions;

export default moviesSlice.reducer;