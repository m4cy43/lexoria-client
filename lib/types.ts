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

//mock data
// export interface Book {
//   id: string;
//   title: string;
//   original_title: string | null;
//   author: string;
//   co_authors: string | null;
//   publisher: string;
//   year: number;
//   place_of_publication: string;
//   original_language: string;
//   translation_language: string | null;
//   genre: string;
//   subgenre: string | null;
//   thematic_category: string;
//   keywords: Array<string> | null;
//   target_audience: string;
//   pages: number;
//   condition: string; // not shown
//   description: string | null;
//   edition: string;
//   availability: string;
//   copies: number;
// }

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
  publishedDateRange?: [string, string]; // масив з 2 дат у форматі ISO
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
