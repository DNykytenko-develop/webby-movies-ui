import type { CreateMovieRequest, CreateMovieResponse, DeleteMovieResponse, ImportMoviesResponse, MovieDetailResponse, MoviesParams, MoviesResponse, UpdateMovieRequest, UpdateMovieResponse } from '@/types/api.ts'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const getApiUrl = () => {
  if (typeof window !== 'undefined' && (window as any)._env_?.API_URL) {
    return (window as any)._env_.API_URL;
  }
  return "http://localhost:8000/api/v1";
};

const API_URL = getApiUrl();

export const moviesApi = createApi({
  reducerPath: 'moviesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: (headers, { getState, endpoint }) => {
      const state = getState() as { auth?: { token?: string } };
      const token = state.auth?.token || '';

      headers.set('authorization', `${token}`);
      
      if (endpoint !== 'importMovies') {
        headers.set('content-type', 'application/json');
      }
      
      return headers;
    },
    validateStatus: (response, result) => {
      if (result && typeof result === 'object' && 'status' in result) {
        return result.status === 1;
      }
      return response.status >= 200 && response.status <= 299;
    },
    responseHandler: async (response) => {
      const text = await response.text();
      return JSON.parse(text);
    },
  }),
  tagTypes: ['Movie'],
  endpoints: (builder) => ({
    getMovies: builder.query<MoviesResponse, MoviesParams | void>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        
        if (params && params.actor) searchParams.append('actor', params.actor);
        if (params && params.title) searchParams.append('title', params.title);
        if (params && params.search) searchParams.append('search', params.search);
        if (params && params.sort) searchParams.append('sort', params.sort);
        if (params && params.order) searchParams.append('order', params.order);
        if (params && params.limit) searchParams.append('limit', params.limit.toString());
        if (params && params.offset) searchParams.append('offset', params.offset.toString());

        return {
          url: `/movies?${searchParams.toString()}`,
        };
      },
      providesTags: ['Movie'],
    }),

    searchMoviesByActor: builder.query<MoviesResponse, { actor: string; sort?: 'id' | 'title' | 'year'; order?: 'ASC' | 'DESC'; limit?: number; offset?: number }>({
      query: ({ actor, sort, order, limit = 20, offset = 0 }) => {
        const searchParams = new URLSearchParams();
        searchParams.append('actor', actor);
        if (sort) searchParams.append('sort', sort);
        if (order) searchParams.append('order', order);
        searchParams.append('limit', limit.toString());
        searchParams.append('offset', offset.toString());
        
        return {
          url: `/movies?${searchParams.toString()}`,
        };
      },
      providesTags: ['Movie'],
    }),

    searchMoviesByTitle: builder.query<MoviesResponse, { title: string; sort?: 'id' | 'title' | 'year'; order?: 'ASC' | 'DESC'; limit?: number; offset?: number }>({
      query: ({ title, sort, order, limit = 20, offset = 0 }) => {
        const searchParams = new URLSearchParams();
        searchParams.append('title', title);
        if (sort) searchParams.append('sort', sort);
        if (order) searchParams.append('order', order);
        searchParams.append('limit', limit.toString());
        searchParams.append('offset', offset.toString());
        
        return {
          url: `/movies?${searchParams.toString()}`,
        };
      },
      providesTags: ['Movie'],
    }),

    searchMovies: builder.query<MoviesResponse, { search: string; sort?: 'id' | 'title' | 'year'; order?: 'ASC' | 'DESC'; limit?: number; offset?: number }>({
      query: ({ search, sort, order, limit = 20, offset = 0 }) => {
        const searchParams = new URLSearchParams();
        searchParams.append('search', search);
        if (sort) searchParams.append('sort', sort);
        if (order) searchParams.append('order', order);
        searchParams.append('limit', limit.toString());
        searchParams.append('offset', offset.toString());
        
        return {
          url: `/movies?${searchParams.toString()}`,
        };
      },
      providesTags: ['Movie'],
    }),

    createMovie: builder.mutation<CreateMovieResponse, CreateMovieRequest>({
      query: (movieData) => ({
        url: '/movies',
        method: 'POST',
        body: movieData,
      }),
      invalidatesTags: ['Movie'],
    }),

    getMovieById: builder.query<MovieDetailResponse, number>({
      query: (id) => ({
        url: `/movies/${id}`,
      }),
      providesTags: (_result, _error, id) => [{ type: 'Movie', id }],
    }),

    deleteMovie: builder.mutation<DeleteMovieResponse, number>({
      query: (id) => ({
        url: `/movies/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Movie'],
    }),

    updateMovie: builder.mutation<UpdateMovieResponse, { id: number; data: UpdateMovieRequest }>({
      query: ({ id, data }) => ({
        url: `/movies/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        'Movie',
        { type: 'Movie', id }
      ],
    }),

    importMovies: builder.mutation<ImportMoviesResponse, File>({
      query: (file) => {
        const formData = new FormData();
        formData.append('movies', file);
        
        return {
          url: '/movies/import',
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['Movie'],
    }),
  }),
});

export const {
  useGetMoviesQuery,
  useSearchMoviesByActorQuery,
  useSearchMoviesByTitleQuery,
  useSearchMoviesQuery,
  useCreateMovieMutation,
  useGetMovieByIdQuery,
  useDeleteMovieMutation,
  useUpdateMovieMutation,
  useImportMoviesMutation,
} = moviesApi;