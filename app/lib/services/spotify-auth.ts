import type { AuthTokens } from '~/lib/types/spotify';

const SPOTIFY_SCOPES = [
	'user-read-private',
	'user-read-email',
	'user-top-read',
	'user-read-recently-played',
].join(' ');

export class SpotifyAuthService {
	private clientId: string;
	private clientSecret?: string;
	private redirectUri: string;

	constructor(clientId: string, redirectUri: string, clientSecret?: string) {
		this.clientId = clientId;
		this.clientSecret = clientSecret;
		this.redirectUri = redirectUri;
	}

	generateCodeVerifier(): string {
		const array = new Uint8Array(32);
		crypto.getRandomValues(array);
		return btoa(String.fromCharCode.apply(null, Array.from(array)))
			.replace(/\+/g, '-')
			.replace(/\//g, '_')
			.replace(/=/g, '');
	}

	async generateCodeChallenge(verifier: string): Promise<string> {
		const encoder = new TextEncoder();
		const data = encoder.encode(verifier);
		const digest = await crypto.subtle.digest('SHA-256', data);
		return btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(digest))))
			.replace(/\+/g, '-')
			.replace(/\//g, '_')
			.replace(/=/g, '');
	}

	async getAuthorizationUrl(): Promise<{ url: string; codeVerifier: string }> {
		const codeVerifier = this.generateCodeVerifier();
		const codeChallenge = await this.generateCodeChallenge(codeVerifier);
		const state = Math.random().toString(36).substring(7);

		const params = new URLSearchParams({
			response_type: 'code',
			client_id: this.clientId,
			scope: SPOTIFY_SCOPES,
			redirect_uri: this.redirectUri,
			state: state,
			code_challenge_method: 'S256',
			code_challenge: codeChallenge,
		});

		const url = `https://accounts.spotify.com/authorize?${params.toString()}`;
		return { url, codeVerifier };
	}

	async exchangeCodeForToken(code: string, codeVerifier: string): Promise<AuthTokens> {
		const response = await fetch('https://accounts.spotify.com/api/token', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				grant_type: 'authorization_code',
				code: code,
				redirect_uri: this.redirectUri,
				client_id: this.clientId,
				code_verifier: codeVerifier,
			}),
		});

		if (!response.ok) {
			const error = await response.text();
			throw new Error(`Failed to exchange code for token: ${error}`);
		}

		return response.json();
	}

	async refreshAccessToken(refreshToken: string): Promise<AuthTokens> {
		if (!this.clientSecret) {
			throw new Error('Client secret is required for token refresh');
		}

		const response = await fetch('https://accounts.spotify.com/api/token', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
				Authorization: `Basic ${btoa(`${this.clientId}:${this.clientSecret}`)}`,
			},
			body: new URLSearchParams({
				grant_type: 'refresh_token',
				refresh_token: refreshToken,
			}),
		});

		if (!response.ok) {
			const error = await response.text();
			throw new Error(`Failed to refresh token: ${error}`);
		}

		return response.json();
	}

	isTokenExpired(token: AuthTokens, issuedAt: number): boolean {
		const now = Date.now();
		const expiresAt = issuedAt + token.expires_in * 1000;
		return now >= expiresAt;
	}
}
