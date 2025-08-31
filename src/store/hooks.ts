import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux'
import type { AppDispatch, RootState } from './store'

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useMoviesState = () => useAppSelector(state => state.movies);
export const useMoviesSearch = () => useAppSelector(state => ({
  searchMode: state.movies.searchMode,
  searchValue: state.movies.searchValue,
  debouncedSearchValue: state.movies.debouncedSearchValue,
  isSearching: state.movies.isSearching,
}));
export const useMoviesPagination = () => useAppSelector(state => ({
  currentPage: state.movies.currentPage,
  itemsPerPage: state.movies.itemsPerPage,
  totalItems: state.movies.totalItems,
}));
export const useMoviesSorting = () => useAppSelector(state => ({
  sortBy: state.movies.sortBy,
  sortOrder: state.movies.sortOrder,
}));