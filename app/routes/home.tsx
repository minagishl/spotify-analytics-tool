import { useEffect } from 'react';
import type { Route } from './+types/home';
import { SpotifyAuthService } from '~/lib/services/spotify-auth';
import { SessionService } from '~/lib/services/session';
import { SpotifyIcon } from '~/components/icons';

export function meta() {
	return [
		{ title: 'Spotify Analytics Tool' },
		{
			name: 'description',
			content:
				'Analyze your Spotify listening habits and discover insights about your music taste.',
		},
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

export default function Home({ loaderData }: Route.ComponentProps) {
	const { clientId, redirectUri } = loaderData;

	useEffect(() => {
		if (SessionService.isLoggedIn()) {
			window.location.href = '/dashboard';
		}
	}, []);

	const handleSpotifyLogin = async () => {
		try {
			const authService = new SpotifyAuthService(clientId, redirectUri);
			const { url, codeVerifier } = await authService.getAuthorizationUrl();

			SessionService.setCodeVerifier(codeVerifier);
			window.location.href = url;
		} catch (error) {
			console.error('Failed to start Spotify login:', error);
		}
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex flex-col justify-center items-center p-4'>
			<div className='max-w-lg w-full bg-white rounded-2xl shadow-2xl p-8 text-center'>
				<div className='mb-8'>
					<div className='w-20 h-20 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center'>
						<SpotifyIcon className='w-12 h-12 text-white' />
					</div>
					<h1 className='text-3xl font-bold text-gray-900 mb-2'>Spotify Analytics</h1>
					<p className='text-gray-600'>
						Discover insights about your music taste with detailed analytics of your Spotify
						listening habits.
					</p>
				</div>

				<div className='space-y-4 mb-8'>
					<div className='flex items-center space-x-3 text-left'>
						<div className='w-6 h-6 bg-green-100 rounded-full flex items-center justify-center'>
							<svg
								className='w-4 h-4 text-green-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M5 13l4 4L19 7'
								/>
							</svg>
						</div>
						<span className='text-gray-700'>
							Top tracks and artists across different time periods
						</span>
					</div>
					<div className='flex items-center space-x-3 text-left'>
						<div className='w-6 h-6 bg-green-100 rounded-full flex items-center justify-center'>
							<svg
								className='w-4 h-4 text-green-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M5 13l4 4L19 7'
								/>
							</svg>
						</div>
						<span className='text-gray-700'>Your most listened genres</span>
					</div>
					<div className='flex items-center space-x-3 text-left'>
						<div className='w-6 h-6 bg-green-100 rounded-full flex items-center justify-center'>
							<svg
								className='w-4 h-4 text-green-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M5 13l4 4L19 7'
								/>
							</svg>
						</div>
						<span className='text-gray-700'>Recently played tracks</span>
					</div>
				</div>

				<button
					onClick={handleSpotifyLogin}
					className='w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer'
				>
					<SpotifyIcon className='w-5 h-5' />
					<span>Connect with Spotify</span>
				</button>

				<p className='text-xs text-gray-500 mt-4'>
					By connecting, you agree to share your Spotify listening data with this application.
				</p>
			</div>
		</div>
	);
}
