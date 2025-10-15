import type {
  User,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  VideoGame,
  Platform,
  Collection,
  Rating,
  OwnedGame,
  PlaySession,
  Follow,
  AccessTime,
  PaginatedResponse,
} from "@/types/api";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

class ApiService {
  private getHeaders(): HeadersInit {
    const token = localStorage.getItem("authToken");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Network error" }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }
    return response.json();
  }

  // Auth endpoints
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AuthResponse>(response);
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AuthResponse>(response);
  }

  async logout(): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: this.getHeaders(),
    });
    return this.handleResponse<void>(response);
  }

  async getCurrentUser(): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<User>(response);
  }

  // VideoGame endpoints
  async getGames(page = 1, pageSize = 20, sort?: string): Promise<PaginatedResponse<VideoGame>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...(sort && { sort }),
    });
    const response = await fetch(`${API_BASE_URL}/api/games?${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PaginatedResponse<VideoGame>>(response);
  }

  async getGame(id: number): Promise<VideoGame> {
    const response = await fetch(`${API_BASE_URL}/api/games/${id}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<VideoGame>(response);
  }

  async searchGames(title: string): Promise<VideoGame[]> {
    const response = await fetch(`${API_BASE_URL}/api/games/search?title=${encodeURIComponent(title)}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<VideoGame[]>(response);
  }

  async getGamesByESRB(rating: string): Promise<VideoGame[]> {
    const response = await fetch(`${API_BASE_URL}/api/games/esrb/${encodeURIComponent(rating)}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<VideoGame[]>(response);
  }

  async createGame(game: Partial<VideoGame>): Promise<VideoGame> {
    const response = await fetch(`${API_BASE_URL}/api/games`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(game),
    });
    return this.handleResponse<VideoGame>(response);
  }

  async updateGame(id: number, game: Partial<VideoGame>): Promise<VideoGame> {
    const response = await fetch(`${API_BASE_URL}/api/games/${id}`, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(game),
    });
    return this.handleResponse<VideoGame>(response);
  }

  async deleteGame(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/games/${id}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });
    return this.handleResponse<void>(response);
  }

  // Rating endpoints
  async getRatings(): Promise<Rating[]> {
    const response = await fetch(`${API_BASE_URL}/api/ratings`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Rating[]>(response);
  }

  async getRatingsByUser(userId: number): Promise<Rating[]> {
    const response = await fetch(`${API_BASE_URL}/api/ratings/user/${userId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Rating[]>(response);
  }

  async getRatingsByGame(gameId: number): Promise<Rating[]> {
    const response = await fetch(`${API_BASE_URL}/api/ratings/game/${gameId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Rating[]>(response);
  }

  async createRating(rating: Partial<Rating>): Promise<Rating> {
    const response = await fetch(`${API_BASE_URL}/api/ratings`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(rating),
    });
    return this.handleResponse<Rating>(response);
  }

  async updateRating(id: number, rating: Partial<Rating>): Promise<Rating> {
    const response = await fetch(`${API_BASE_URL}/api/ratings/${id}`, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(rating),
    });
    return this.handleResponse<Rating>(response);
  }

  async deleteRating(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/ratings/${id}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });
    return this.handleResponse<void>(response);
  }

  // OwnedGame endpoints
  async getOwnedGames(): Promise<OwnedGame[]> {
    const response = await fetch(`${API_BASE_URL}/api/owned-games`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<OwnedGame[]>(response);
  }

  async getOwnedGamesByUser(userId: number): Promise<OwnedGame[]> {
    const response = await fetch(`${API_BASE_URL}/api/owned-games/user/${userId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<OwnedGame[]>(response);
  }

  async createOwnedGame(ownedGame: Partial<OwnedGame>): Promise<OwnedGame> {
    const response = await fetch(`${API_BASE_URL}/api/owned-games`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(ownedGame),
    });
    return this.handleResponse<OwnedGame>(response);
  }

  async deleteOwnedGame(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/owned-games/${id}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });
    return this.handleResponse<void>(response);
  }

  // Collection endpoints
  async getCollections(): Promise<Collection[]> {
    const response = await fetch(`${API_BASE_URL}/api/collections`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Collection[]>(response);
  }

  async getCollection(id: number): Promise<Collection> {
    const response = await fetch(`${API_BASE_URL}/api/collections/${id}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Collection>(response);
  }

  async getCollectionsByUser(userId: number): Promise<Collection[]> {
    const response = await fetch(`${API_BASE_URL}/api/collections/user/${userId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Collection[]>(response);
  }

  async createCollection(collection: Partial<Collection>): Promise<Collection> {
    const response = await fetch(`${API_BASE_URL}/api/collections`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(collection),
    });
    return this.handleResponse<Collection>(response);
  }

  async updateCollection(id: number, collection: Partial<Collection>): Promise<Collection> {
    const response = await fetch(`${API_BASE_URL}/api/collections/${id}`, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(collection),
    });
    return this.handleResponse<Collection>(response);
  }

  async deleteCollection(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/collections/${id}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });
    return this.handleResponse<void>(response);
  }

  // Follow endpoints
  async getFollowers(userId: number): Promise<Follow[]> {
    const response = await fetch(`${API_BASE_URL}/api/follows/followers/${userId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Follow[]>(response);
  }

  async getFollowing(userId: number): Promise<Follow[]> {
    const response = await fetch(`${API_BASE_URL}/api/follows/following/${userId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Follow[]>(response);
  }

  async followUser(followedId: number): Promise<Follow> {
    const response = await fetch(`${API_BASE_URL}/api/follows`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify({ followedId }),
    });
    return this.handleResponse<Follow>(response);
  }

  async unfollowUser(followerId: number, followedId: number): Promise<void> {
    const response = await fetch(
      `${API_BASE_URL}/api/follows/unfollow?followerId=${followerId}&followedId=${followedId}`,
      {
        method: "DELETE",
        headers: this.getHeaders(),
      }
    );
    return this.handleResponse<void>(response);
  }

  // PlaySession endpoints
  async getPlaySessions(): Promise<PlaySession[]> {
    const response = await fetch(`${API_BASE_URL}/api/play-sessions`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PlaySession[]>(response);
  }

  async getPlaySessionsByUser(userId: number): Promise<PlaySession[]> {
    const response = await fetch(`${API_BASE_URL}/api/play-sessions/user/${userId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PlaySession[]>(response);
  }

  async getPlaySessionsByGame(gameId: number): Promise<PlaySession[]> {
    const response = await fetch(`${API_BASE_URL}/api/play-sessions/game/${gameId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PlaySession[]>(response);
  }

  async createPlaySession(session: Partial<PlaySession>): Promise<PlaySession> {
    const response = await fetch(`${API_BASE_URL}/api/play-sessions`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(session),
    });
    return this.handleResponse<PlaySession>(response);
  }

  async deletePlaySession(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/play-sessions/${id}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });
    return this.handleResponse<void>(response);
  }

  // Platform endpoints
  async getPlatforms(): Promise<Platform[]> {
    const response = await fetch(`${API_BASE_URL}/api/platforms`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Platform[]>(response);
  }

  async getPlatform(id: number): Promise<Platform> {
    const response = await fetch(`${API_BASE_URL}/api/platforms/${id}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Platform>(response);
  }
}

export const api = new ApiService();
