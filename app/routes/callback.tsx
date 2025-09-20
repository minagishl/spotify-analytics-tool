import { useEffect, useState } from 'react';
import type { Route } from './+types/callback';
import { SpotifyAuthService } from '~/lib/services/spotify-auth';
import { SpotifyApiService } from '~/lib/services/spotify-api';
import { SessionService } from '~/lib/services/session';
import { LoadingIcon, ErrorIcon, CheckIcon } from '~/components/icons';

export function meta() {
	return [
		{ title: 'Connecting to Spotify...' },
		{ name: 'description', content: 'Completing your Spotify connection.' },
	];
}

export function loader({ context }: Route.LoaderArgs) {
	const clientId = context.cloudflare.env.SPOTIFY_CLIENT_ID;
	const redirectUri = context.cloudflare.env.SPOTIFY_REDIRECT_URI;

	return {
		clientId,
		redirectUri,
	};
}

export default function Callback({ loaderData }: Route.ComponentProps) {
	const { clientId, redirectUri } = loaderData;
	const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
	const [error, setError] = useState<string>('');

	useEffect(() => {
		const handleCallback = async () => {
			try {
				const urlParams = new URLSearchParams(window.location.search);
				const code = urlParams.get('code');
				const error = urlParams.get('error');

				if (error) {
					throw new Error(`Spotify authorization error: ${error}`);
				}

				if (!code) {
					throw new Error('No authorization code received from Spotify');
				}

				const codeVerifier = SessionService.getCodeVerifier();
				if (!codeVerifier) {
					throw new Error('Code verifier not found. Please try logging in again.');
				}

				const authService = new SpotifyAuthService(clientId, redirectUri);
				const tokens = await authService.exchangeCodeForToken(code, codeVerifier);

				const apiService = new SpotifyApiService(tokens.access_token);
				const user = await apiService.getCurrentUser();

				SessionService.setSession(tokens, user);
				SessionService.clearCodeVerifier();

				setStatus('success');

				setTimeout(() => {
					window.location.href = '/dashboard';
				}, 2000);
			} catch (error) {
				console.error('Callback error:', error);
				setError(error instanceof Error ? error.message : 'An unknown error occurred');
				setStatus('error');

				SessionService.clearSession();
				SessionService.clearCodeVerifier();
			}
		};

		handleCallback();
	}, [clientId, redirectUri]);

	const handleRetry = () => {
		window.location.href = '/';
	};

	if (status === 'loading') {
		return (
			<div className='min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex flex-col justify-center items-center p-4'>
				<div className='max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center'>
					<LoadingIcon className='w-16 h-16 mx-auto mb-6' />
					<h1 className='text-2xl font-bold text-gray-900 mb-2'>Connecting to Spotify</h1>
					<p className='text-gray-600'>Please wait while we complete your connection...</p>
				</div>
			</div>
		);
	}

	if (status === 'error') {
		return (
			<div className='min-h-screen bg-gradient-to-br from-red-400 via-red-500 to-red-600 flex flex-col justify-center items-center p-4'>
				<div className='max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center'>
					<div className='w-16 h-16 bg-red-500 rounded-full mx-auto mb-6 flex items-center justify-center'>
						<ErrorIcon className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-2xl font-bold text-gray-900 mb-2'>Connection Failed</h1>
					<p className='text-gray-600 mb-6'>{error}</p>
					<button
						onClick={handleRetry}
						className='w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200'
					>
						Try Again
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex flex-col justify-center items-center p-4'>
			<div className='max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center'>
				<div className='w-16 h-16 bg-green-500 rounded-full mx-auto mb-6 flex items-center justify-center'>
					<CheckIcon className='w-8 h-8 text-white' />
				</div>
				<h1 className='text-2xl font-bold text-gray-900 mb-2'>Successfully Connected!</h1>
				<p className='text-gray-600 mb-6'>Redirecting you to your dashboard...</p>
			</div>
		</div>
	);
}
