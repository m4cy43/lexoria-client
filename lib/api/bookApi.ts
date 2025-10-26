import type {
  Book,
  BookQuery,
  BookRequest,
  Entity,
  FilterSearchRequest,
  PaginatedResponse,
} from '@/lib/types';

import { baseApi } from './baseApi';

export const bookApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBooks: builder.query<PaginatedResponse<Book>, BookQuery>({
      query: ({
        page = 1,
        limit = 10,
        search = '',
        searchType = 'text',
        filter,
      }) => ({
        url: `books?page=${page}&limit=${limit}&search=${search}&searchType=${searchType}&filter.authors[]=${filter?.authors}&filter.categories[]=${filter?.categories}&filter.publishers[]=${filter?.publishers}`,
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
    // addToFavorite: builder.query<{ status: boolean }, BookRequest>({
    //   query: ({ id }) => ({
    //     url: `books/${id}/favorite`,
    //     method: 'POST',
    //   }),
    //   providesTags: ['Book'],
    // }),
    addToFavorite: builder.mutation<{ status: boolean }, { id: string }>({
      query: ({ id }) => ({
        url: `books/${id}/favorite`,
        method: 'POST',
      }),
      invalidatesTags: ['Book'],
    }),
    getAuthorsFilter: builder.query<
      PaginatedResponse<Entity>,
      FilterSearchRequest
    >({
      query: ({ search }) => ({
        url: `authors?limit=100&search=${search}`,
        method: 'GET',
      }),
      providesTags: ['Author'],
    }),
    getPublishersFilter: builder.query<
      PaginatedResponse<Entity>,
      FilterSearchRequest
    >({
      query: ({ search }) => ({
        url: `publishers?limit=100&search=${search}`,
        method: 'GET',
      }),
      providesTags: ['Publishers'],
    }),
    getCategoriesFilter: builder.query<
      PaginatedResponse<Entity>,
      FilterSearchRequest
    >({
      query: ({ search }) => ({
        url: `categories?limit=100&search=${search}`,
        method: 'GET',
      }),
      providesTags: ['Categories'],
    }),
  }),
});

export const {
  useGetBooksQuery,
  useGetBookQuery,
  useGetAuthorsFilterQuery,
  useGetCategoriesFilterQuery,
  useGetPublishersFilterQuery,
  useAddToFavoriteMutation,
} = bookApi;
