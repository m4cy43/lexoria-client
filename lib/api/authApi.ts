import { baseApi } from './baseApi';
import type {
  LoginRequest,
  LoginResponse,
  RegisterResponse,
  RegisterRequest,
} from '@/lib/types';

interface User {
  id: string;
  name: string;
  email: string;
}

interface GetCurrentUserResponse {
  user: User;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (credentials) => ({
        url: 'auth/register',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth', 'User'],
    }),
    getCurrentUser: builder.query<GetCurrentUserResponse, void>({
      query: () => ({
        url: 'auth/me',
        method: 'GET',
      }),
      providesTags: ['Auth', 'User'],
    }),
    logout: builder.query<void, void>({
      query: () => ({
        url: 'auth/logout',
        method: 'POST',
      }),
      providesTags: ['Auth'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetCurrentUserQuery,
  useLogoutQuery,
} = authApi;
