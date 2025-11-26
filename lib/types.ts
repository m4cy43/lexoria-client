export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

export interface RegisterResponse {
  accessToken: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  iconUrl: null;
  roles: string[];
}

export interface BookRequest {
  id: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  itemsInPage?: number;
  // sortOptions?: any;
  // filterOptions?: any;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
  recommended?: RecommendedBook[];
}

export enum SortDirection {
  ASC = 'ASC',
  DESC = 'DESC',
}

export interface Entity {
  id: string;
  name: string;
}

export interface NullEntity {
  id: null;
  name: null;
}

export interface Book {
  id: string;
  title: string;
  publishedDate: string; // ISO string
  description?: string;
  imageUrl: string;

  similarityScore?: number | null;
  distance?: number | null;

  authors: Entity[];
  categories: Entity[];
  publisher: Entity | NullEntity | null;

  // Similar books - only in books/:id
  similarBooks?: Book[];

  isFavorite?: boolean;
}

export interface RecommendedBook {
  id: string;
  title: string;
  reason: string;
  imageUrl: string;

  authors: Entity[];
  categories: Entity[];
  publisher: Entity | NullEntity | null;
}

export interface BookSort {
  title?: SortDirection;
  publishedDate?: SortDirection;
  categories?: SortDirection;
  authors?: SortDirection;
  publishers?: SortDirection;
}

export interface BookFilters {
  categories?: string[];
  authors?: string[];
  publishers?: string[];
  publishedDateRange?: [string, string]; // Array of two(2) Dates in ISO format
}

export interface Pagination {
  page?: number; // default 1
  limit?: number; // default 10
  skip?: number; // default 0
}

export interface SearchQuery {
  search?: string;
  searchType?: string;
}

export interface BaseQuery extends Pagination, SearchQuery {}

export interface BookQuery extends BaseQuery {
  sort?: BookSort;
  filter?: BookFilters;
  similarityThreshold?: number; // 0..1
}

export interface FilterSearchRequest {
  search: string;
}

export interface UserActivity {
  searchLogs: SearchLog[];
  lastSeen: Favorite[];
  favorites: Favorite[];
}

export interface SearchLog {
  id: string;
  searchType: 'text' | 'vector' | 'fuzzy' | 'hybrid' | 'hybrid-fast' | 'rag';
  queryText: string;
  resultsCount: number;
  executionTimeMs: number;
  createdAt: string;
}

export interface Favorite {
  id: string;
  createdAt: string;
  book: Book;
}
