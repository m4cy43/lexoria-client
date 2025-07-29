import { baseApi } from './baseApi';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
}

interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

interface RegisterResponse {
  accessToken: string;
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
    // getCurrentUser: builder.mutation<GetUserResponse, GetUserRequest>({
    //   query: () => ({
    //     url: 'auth/me',
    //     method: 'GET',
    //   }),
    // }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
