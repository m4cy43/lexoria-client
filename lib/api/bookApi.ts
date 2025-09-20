import type {
  Book,
  BookQuery,
  BookRequest,
  PaginatedResponse,
} from '@/lib/types';

import { baseApi } from './baseApi';

export const bookApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBooks: builder.query<PaginatedResponse<Book>, BookQuery>({
      query: ({ page = 1, limit = 10, search = '', searchType = 'text' }) => ({
        url: `books?page=${page}&limit=${limit}&search=${search}&searchType=${searchType}`,
        method: 'GET',
      }),
      providesTags: ['Book'],
    }),
    getBook: builder.query<Book, BookRequest>({
      query: ({ id }) => ({
        url: `books/${id}`,
        method: 'GET',
      }),
      providesTags: ['Book'],
    }),
  }),
});

export const { useGetBooksQuery, useGetBookQuery } = bookApi;
