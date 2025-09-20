import type { AuthTokens, SpotifyUser } from '~/lib/types/spotify';

const SESSION_STORAGE_KEY = 'spotify_session';
const CODE_VERIFIER_KEY = 'spotify_code_verifier';

export interface SessionData {
	tokens: AuthTokens;
	user: SpotifyUser;
	issuedAt: number;
}

export class SessionService {
	static setSession(tokens: AuthTokens, user: SpotifyUser): void {
		const sessionData: SessionData = {
			tokens,
			user,
			issuedAt: Date.now(),
		};

		if (typeof window !== 'undefined') {
			localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData));
		}
	}

	static getSession(): SessionData | null {
		if (typeof window === 'undefined') {
			return null;
		}

		const sessionStr = localStorage.getItem(SESSION_STORAGE_KEY);
		if (!sessionStr) {
			return null;
		}

		try {
			return JSON.parse(sessionStr);
		} catch {
			SessionService.clearSession();
			return null;
		}
	}

	static clearSession(): void {
		if (typeof window !== 'undefined') {
			localStorage.removeItem(SESSION_STORAGE_KEY);
			localStorage.removeItem(CODE_VERIFIER_KEY);
		}
	}

	static isLoggedIn(): boolean {
		return SessionService.getSession() !== null;
	}

	static setCodeVerifier(codeVerifier: string): void {
		if (typeof window !== 'undefined') {
			localStorage.setItem(CODE_VERIFIER_KEY, codeVerifier);
		}
	}

	static getCodeVerifier(): string | null {
		if (typeof window === 'undefined') {
			return null;
		}
		return localStorage.getItem(CODE_VERIFIER_KEY);
	}

	static clearCodeVerifier(): void {
		if (typeof window !== 'undefined') {
			localStorage.removeItem(CODE_VERIFIER_KEY);
		}
	}
}
