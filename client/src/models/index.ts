export interface User {
  id: string
  username: string
  displayName: string
  email: string
  avatar: string | null
  coverImage: string | null
  bio: string | null
  createdAt: string
  followersCount: number
  followingCount: number
  moviesWatchedCount: number
  reviewsCount: number
  isFollowing?: boolean
  isMe?: boolean
}

export interface Movie {
  id: string
  tmdbId: number
  title: string
  originalTitle: string
  overview: string
  posterPath: string | null
  backdropPath: string | null
  releaseDate: string
  runtime: number
  genres: Genre[]
  voteAverage: number
  voteCount: number
  popularity: number
  language: string
  director: string | null
  communityRating: number | null
  communityRatingsCount: number
  userRating: number | null
  isWatched: boolean
  isFavorite: boolean
  isInWatchlist: boolean
}

export interface Genre {
  id: number
  name: string
}

export interface CastMember {
  id: number
  name: string
  character: string
  profilePath: string | null
  order: number
}

export interface CrewMember {
  id: number
  name: string
  job: string
  department: string
  profilePath: string | null
}

export interface Trailer {
  id: string
  key: string
  name: string
  site: string
  type: string
}

export interface MovieDetails extends Movie {
  cast: CastMember[]
  crew: CrewMember[]
  trailers: Trailer[]
  similarMovies: Movie[]
  reviewsPreview: Review[]
}

export interface Review {
  id: string
  movieId: string
  movie?: Movie
  userId: string
  user: User
  rating: number | null
  content: string
  hasSpoilers: boolean
  likesCount: number
  commentsCount: number
  isLiked: boolean
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: string
  reviewId: string
  userId: string
  user: User
  content: string
  createdAt: string
  updatedAt: string
}

export interface ChatMessage {
  id: string
  movieId: string
  userId: string
  user: User
  content: string
  imageUrl: string | null
  createdAt: string
  isOwn?: boolean
}

export interface Notification {
  id: string
  type: 'like' | 'comment' | 'follow' | 'reply' | 'watchlist' | 'review'
  actorId: string
  actor: User
  targetId: string
  targetType: 'review' | 'movie' | 'user' | 'comment'
  movieId?: string
  movie?: Movie
  message: string
  isRead: boolean
  createdAt: string
}

export interface WatchlistItem {
  id: string
  userId: string
  movieId: string
  movie: Movie
  addedAt: string
}

export interface ActivityItem {
  id: string
  userId: string
  type: 'watched' | 'rated' | 'reviewed' | 'favorited' | 'watchlisted' | 'followed'
  movieId?: string
  movie?: Movie
  targetUserId?: string
  targetUser?: User
  rating?: number
  reviewId?: string
  createdAt: string
}

export interface UserStats {
  totalWatched: number
  totalReviews: number
  totalRatings: number
  averageRating: number
  favoriteGenres: { genre: Genre; count: number }[]
  watchedThisYear: number
  watchedThisMonth: number
}

export interface AuthUser {
  id: string
  username: string
  displayName: string
  email: string
  avatar: string | null
  token: string
}

export interface PaginatedResponse<T> {
  data: T[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface ApiError {
  message: string
  code: string
  status: number
}
