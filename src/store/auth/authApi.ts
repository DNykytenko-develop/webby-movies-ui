import type { AuthSuccessResponse, LoginRequest, RegisterRequest } from '@/types/api.ts'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const getApiUrl = () => {
  if (typeof window !== 'undefined' && (window as any)._env_?.API_URL) {
    return (window as any)._env_.API_URL;
  }
  return "http://localhost:8000/api/v1";
};

const API_URL = getApiUrl();

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as { auth?: { token?: string } };
      const token = state.auth?.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      headers.set('content-type', 'application/json');
      return headers;
    },
    validateStatus: (response, result) => {
      return response.status === 200 && result.status === 1;
    },
  }),
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    register: builder.mutation<AuthSuccessResponse, RegisterRequest>({
      query: (credentials) => ({
        url: '/users',
        method: 'POST',
        body: credentials,
      }),
    }),
    login: builder.mutation<AuthSuccessResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/sessions',
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation } = authApi;