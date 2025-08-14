import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';

const redirectToSignIn = () => {
  window.location.href = 'http://localhost:3000/sign-in';
};

const baseQuery = fetchBaseQuery({
  // baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001',
  baseUrl: 'https://838b71fcc394.ngrok-free.app',
  credentials: 'include', // Cookie-based auth
  prepareHeaders: (headers, { getState }) => {
    headers.set('Content-Type', 'application/json');
    headers.set('ngrok-skip-browser-warning', 'true');
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // If we get 401, try to refresh
  if (result.error && result.error.status === 401) {
    // Try to refresh the token
    const refreshResult = await baseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      // Retry the original request
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Redirect to sign-in page
      redirectToSignIn();

      return {
        error: {
          status: 401,
          data: { message: 'Authentication failed. Please sign in again.' },
        },
      };
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'User', 'Book'],
  endpoints: () => ({}),
});
