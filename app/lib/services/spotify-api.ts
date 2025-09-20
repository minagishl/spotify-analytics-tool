import type {
	SpotifyUser,
	SpotifyTopTracksResponse,
	SpotifyTopArtistsResponse,
	SpotifyRecentlyPlayedResponse,
	TimeRange,
} from '~/lib/types/spotify';

export class SpotifyApiService {
	private accessToken: string;

	constructor(accessToken: string) {
		this.accessToken = accessToken;
	}

	private async request<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
		const url = new URL(`https://api.spotify.com/v1${endpoint}`);

		if (params) {
			Object.entries(params).forEach(([key, value]) => {
				url.searchParams.append(key, value);
			});
		}

		const response = await fetch(url.toString(), {
			headers: {
				Authorization: `Bearer ${this.accessToken}`,
				'Content-Type': 'application/json',
			},
		});

		if (!response.ok) {
			const error = await response.text();
			throw new Error(`Spotify API error: ${response.status} ${error}`);
		}

		return response.json();
	}

	async getCurrentUser(): Promise<SpotifyUser> {
		return this.request<SpotifyUser>('/me');
	}

	async getTopTracks(
		timeRange: TimeRange = 'medium_term',
		limit: number = 20
	): Promise<SpotifyTopTracksResponse> {
		return this.request<SpotifyTopTracksResponse>('/me/top/tracks', {
			time_range: timeRange,
			limit: limit.toString(),
		});
	}

	async getTopArtists(
		timeRange: TimeRange = 'medium_term',
		limit: number = 20
	): Promise<SpotifyTopArtistsResponse> {
		return this.request<SpotifyTopArtistsResponse>('/me/top/artists', {
			time_range: timeRange,
			limit: limit.toString(),
		});
	}

	async getRecentlyPlayed(limit: number = 50): Promise<SpotifyRecentlyPlayedResponse> {
		return this.request<SpotifyRecentlyPlayedResponse>('/me/player/recently-played', {
			limit: limit.toString(),
		});
	}

	async getTopGenres(
		timeRange: TimeRange = 'short_term'
	): Promise<Array<{ genre: string; count: number }>> {
		const artists = await this.getTopArtists(timeRange, 50);
		const genreCount: Record<string, number> = {};

		artists.items.forEach((artist) => {
			if (artist.genres) {
				artist.genres.forEach((genre) => {
					genreCount[genre] = (genreCount[genre] || 0) + 1;
				});
			}
		});

		return Object.entries(genreCount)
			.map(([genre, count]) => ({ genre, count }))
			.sort((a, b) => b.count - a.count)
			.slice(0, 10);
	}
}
