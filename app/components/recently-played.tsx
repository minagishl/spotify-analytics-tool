import { useEffect, useState } from 'react';
import type { SpotifyRecentlyPlayedResponse } from '~/lib/types/spotify';
import { SpotifyApiService } from '~/lib/services/spotify-api';
import { getSpotifyTrackUrl, openInSpotify, formatPlayedAt } from '~/lib/utils/spotify-urls';
import { LoadingSpinner } from '~/components/loading-spinner';
import { SpotifyIcon, WarningIcon } from '~/components/icons';

interface RecentlyPlayedProps {
	accessToken: string;
}

export function RecentlyPlayed({ accessToken }: RecentlyPlayedProps) {
	const [recentlyPlayed, setRecentlyPlayed] = useState<SpotifyRecentlyPlayedResponse | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>('');
	const [showAll, setShowAll] = useState(false);

	useEffect(() => {
		const fetchRecentlyPlayed = async () => {
			try {
				setLoading(true);
				setError('');

				const apiService = new SpotifyApiService(accessToken);
				const response = await apiService.getRecentlyPlayed(50);
				setRecentlyPlayed(response);
			} catch (err) {
				console.error('Failed to fetch recently played:', err);
				setError(err instanceof Error ? err.message : 'Failed to load recently played tracks');
			} finally {
				setLoading(false);
			}
		};

		fetchRecentlyPlayed();
		setShowAll(false); // Reset show all when accessToken changes
	}, [accessToken]);

	const handleOpenInSpotify = (trackId: string) => {
		openInSpotify(getSpotifyTrackUrl(trackId));
	};

	const handleToggleShowAll = () => {
		setShowAll((prev) => !prev);
	};

	const handleExport = () => {
		if (!recentlyPlayed) return;

		const csvContent = [
			['Track', 'Artist', 'Album', 'Played At'],
			...recentlyPlayed.items.map((item) => [
				item.track.name,
				item.track.artists.map((artist) => artist.name).join('; '),
				item.track.album.name,
				item.played_at,
			]),
		]
			.map((row) => row.join(','))
			.join('\n');

		const blob = new Blob([csvContent], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `spotify-recently-played.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};

	const displayedItems = showAll
		? recentlyPlayed?.items || []
		: recentlyPlayed?.items.slice(0, 10) || [];
	const hasMoreItems = recentlyPlayed ? recentlyPlayed.items.length > 10 : false;

	return (
		<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
			<div className='flex items-center justify-between mb-6'>
				<h3 className='text-xl font-semibold text-gray-900'>Recently Played</h3>
				<div className='flex items-center space-x-3'>
					<button
						onClick={handleExport}
						disabled={
							loading === true ||
							error !== undefined ||
							!recentlyPlayed ||
							recentlyPlayed.items.length === 0
						}
						className='px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
					>
						Export CSV
					</button>
					<span className='text-sm text-gray-500'>Last 50 tracks</span>
				</div>
			</div>

			{loading && (
				<div className='flex items-center justify-center py-12'>
					<LoadingSpinner size='lg' />
				</div>
			)}

			{error && (
				<div className='text-center py-12'>
					<div className='text-red-500 mb-2'>
						<WarningIcon className='w-12 h-12 mx-auto mb-4 text-red-500' />
					</div>
					<p className='text-gray-600'>{error}</p>
				</div>
			)}

			{!loading && !error && (!recentlyPlayed || recentlyPlayed.items.length === 0) && (
				<div className='text-center py-12'>
					<p className='text-gray-500'>No recently played tracks found.</p>
				</div>
			)}

			{!loading && !error && recentlyPlayed && recentlyPlayed.items.length > 0 && (
				<div className='space-y-4'>
					{displayedItems.map((item) => (
						<div
							key={`${item.track.id}-${item.played_at}`}
							className='flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors'
						>
							{item.track.album.images[0] && (
								<img
									src={item.track.album.images[0].url}
									alt={item.track.album.name}
									className='w-12 h-12 rounded-md'
								/>
							)}

							<div className='flex-1 min-w-0'>
								<p className='text-sm font-medium text-gray-900 truncate'>{item.track.name}</p>
								<p className='text-sm text-gray-500 truncate'>
									{item.track.artists.map((artist) => artist.name).join(', ')}
								</p>
								<p className='text-xs text-gray-400'>{formatPlayedAt(item.played_at)}</p>
							</div>

							<button
								onClick={() => handleOpenInSpotify(item.track.id)}
								className='p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors cursor-pointer'
								title='Open in Spotify'
							>
								<SpotifyIcon className='w-5 h-5' />
							</button>
						</div>
					))}

					{hasMoreItems && (
						<div className='flex justify-center pt-6'>
							<button
								onClick={handleToggleShowAll}
								className='px-6 py-3 bg-green-50 text-green-700 font-medium rounded-lg hover:bg-green-100 transition-colors'
							>
								{showAll ? 'Show Less' : 'Show All'}
							</button>
						</div>
					)}
				</div>
			)}
		</div>
	);
}
