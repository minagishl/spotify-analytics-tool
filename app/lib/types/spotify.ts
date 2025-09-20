export interface SpotifyUser {
	id: string;
	display_name: string;
	email: string;
	country: string;
	images: Array<{
		url: string;
		height: number;
		width: number;
	}>;
	followers: {
		total: number;
	};
}

export interface SpotifyTrack {
	id: string;
	name: string;
	preview_url: string | null;
	external_urls: {
		spotify: string;
	};
	artists: SpotifyArtist[];
	album: {
		id: string;
		name: string;
		images: Array<{
			url: string;
			height: number;
			width: number;
		}>;
	};
	popularity: number;
	duration_ms: number;
}

export interface SpotifyArtist {
	id: string;
	name: string;
	external_urls: {
		spotify: string;
	};
	images?: Array<{
		url: string;
		height: number;
		width: number;
	}>;
	genres?: string[];
	popularity?: number;
	followers?: {
		total: number;
	};
}

export interface SpotifyTopTracksResponse {
	items: SpotifyTrack[];
	total: number;
	limit: number;
	offset: number;
	href: string;
	next: string | null;
	previous: string | null;
}

export interface SpotifyTopArtistsResponse {
	items: SpotifyArtist[];
	total: number;
	limit: number;
	offset: number;
	href: string;
	next: string | null;
	previous: string | null;
}

export interface SpotifyRecentlyPlayedResponse {
	items: Array<{
		track: SpotifyTrack;
		played_at: string;
		context: {
			type: string;
			href: string;
			external_urls: {
				spotify: string;
			};
			uri: string;
		} | null;
	}>;
	next: string | null;
	cursors: {
		after: string;
		before: string;
	};
	limit: number;
	href: string;
}

export type TimeRange = 'short_term' | 'medium_term' | 'long_term';

export interface AuthTokens {
	access_token: string;
	token_type: string;
	scope: string;
	expires_in: number;
	refresh_token: string;
}
