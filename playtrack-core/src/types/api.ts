// API Type Definitions

export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface VideoGame {
  id: number;
  title: string;
  description?: string;
  releaseDate?: string;
  esrbRating?: string;
  coverImage?: string;
  genreId?: number;
  createdAt: string;
}

export interface Platform {
  id: number;
  name: string;
  manufacturer?: string;
  releaseYear?: number;
}

export interface Collection {
  id: number;
  userId: number;
  name: string;
  description?: string;
  isPublic: boolean;
  createdAt: string;
}

export interface Rating {
  id: number;
  userId: number;
  gameId: number;
  rating: number;
  review?: string;
  createdAt: string;
}

export interface OwnedGame {
  id: number;
  userId: number;
  gameId: number;
  platformId?: number;
  purchaseDate?: string;
  isPurchased: boolean;
}

export interface PlaySession {
  id: number;
  userId: number;
  gameId: number;
  startTime: string;
  endTime?: string;
  durationMinutes?: number;
}

export interface Follow {
  id: number;
  followerId: number;
  followedId: number;
  createdAt: string;
}

export interface AccessTime {
  id: number;
  userId: number;
  accessTime: string;
  ipAddress?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  status: number;
}
