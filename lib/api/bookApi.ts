import type { Book, BookQuery, PaginatedResponse } from '@/lib/types';

import { baseApi } from './baseApi';

export const bookApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // login: builder.mutation<LoginResponse, LoginRequest>({
    //   query: (credentials) => ({
    //     url: 'auth/login',
    //     method: 'POST',
    //     body: credentials,
    //   }),
    //   invalidatesTags: ['Auth'],
    // }),
    getBooks: builder.query<PaginatedResponse<Book>, BookQuery>({
      query: () => ({
        url: 'books',
        method: 'GET',
      }),
      providesTags: ['Book'],
    }),
  }),
});

export const { useGetBooksQuery } = bookApi;
