import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';

const baseQuery = fetchBaseQuery({
  // baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
  baseUrl: 'https://29887282240b.ngrok-free.app',
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    // Add auth token if needed
    // const token = (getState() as RootState).auth.token
    // if (token) {
    //   headers.set('authorization', `Bearer ${token}`)
    // }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  // Handle token refresh logic here if needed
  if (result.error && result.error.status === 401) {
    // Try to refresh token
    // const refreshResult = await baseQuery('/auth/refresh', api, extraOptions)
    // Handle refresh logic...
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'User', 'Book'],
  endpoints: () => ({}),
});
