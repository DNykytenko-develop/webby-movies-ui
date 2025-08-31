export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthSuccessResponse {
  token: string;
  status: 1;
}

export interface AuthErrorResponse {
  status: 0;
  error: {
    fields?: Record<string, string>;
    code: string;
  };
}

export type AuthResponse = AuthSuccessResponse | AuthErrorResponse;

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

interface Timestamps {
  createdAt: string;
  updatedAt: string;
}

export interface MovieBase {
  id: number;
  title: string;
  year: number;
  format: 'VHS' | 'DVD' | 'Blu-Ray';
}

export interface Movie extends MovieBase, Timestamps {}

export interface Actor extends Timestamps {
  id: number;
  name: string;
}

export interface MovieDetail extends MovieBase, Timestamps {
  actors: Actor[];
}

export type CreateMovieRequest = Pick<MovieDetail, 'title' | 'year' | 'format'> & {
  actors: string[];
};

export type UpdateMovieRequest = Partial<Pick<MovieDetail, 'title' | 'year' | 'format'>> & {
  actors?: string[];
};

export interface MovieDetailResponse {
  data: MovieDetail;
  status: 1;
}

export interface UpdateMovieResponse {
  data: MovieDetail;
  status: 1;
}

export interface DeleteMovieResponse {
  status: 1;
  message?: string;
}

export interface MoviesResponse {
  data: Movie[];
  meta: {
    total: number;
  };
  status: 1;
}

export interface MoviesParams {
  actor?: string;
  title?: string;
  search?: string;
  sort?: 'id' | 'title' | 'year';
  order?: 'ASC' | 'DESC';
  limit?: number;
  offset?: number;
}

export interface CreateMovieResponse {
  data: MovieDetail;
  status: 1;
}

export interface ImportMoviesResponse {
  data: Movie[];
  status: 1;
}

export type MovieFormData = Pick<MovieBase, 'title' | 'year' | 'format'>;

export type EditMovieFormData = MovieFormData;