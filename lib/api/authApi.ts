import { baseApi } from './baseApi';
import type {
  LoginRequest,
  LoginResponse,
  User,
  RegisterResponse,
  RegisterRequest,
} from '@/lib/types';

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
    getCurrentUser: builder.mutation<User, void>({
      query: () => ({
        url: 'auth/me',
        method: 'GET',
      }),
    }),
    // or <{ success: boolean }, void>
    logout: builder.mutation<void, void>({
      query: () => ({
        url: 'auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth', 'User'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetCurrentUserMutation,
  useLogoutMutation,
} = authApi;
