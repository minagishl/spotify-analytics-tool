import { useEffect, useState } from 'react';
import type { TimeRange, SpotifyArtist } from '~/lib/types/spotify';
import { SpotifyApiService } from '~/lib/services/spotify-api';
import { getSpotifyArtistUrl, openInSpotify, getTimeRangeLabel } from '~/lib/utils/spotify-urls';
import { LoadingSpinner } from '~/components/loading-spinner';
import { SpotifyIcon, WarningIcon, UserIcon } from '~/components/icons';

interface TopArtistsProps {
	accessToken: string;
	timeRange: TimeRange;
}

export function TopArtists({ accessToken, timeRange }: TopArtistsProps) {
	const [artists, setArtists] = useState<SpotifyArtist[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>('');
	const [showAll, setShowAll] = useState(false);

	useEffect(() => {
		const fetchTopArtists = async () => {
			try {
				setLoading(true);
				setError('');

				const apiService = new SpotifyApiService(accessToken);
				const response = await apiService.getTopArtists(timeRange, 50);
				setArtists(response.items);
			} catch (err) {
				console.error('Failed to fetch top artists:', err);
				setError(err instanceof Error ? err.message : 'Failed to load top artists');
			} finally {
				setLoading(false);
			}
		};

		fetchTopArtists();
		setShowAll(false); // Reset show all when timeRange changes
	}, [accessToken, timeRange]);

	const handleOpenInSpotify = (artistId: string) => {
		openInSpotify(getSpotifyArtistUrl(artistId));
	};

	const handleToggleShowAll = () => {
		setShowAll((prev) => !prev);
	};

	const handleExport = () => {
		const csvContent = [
			['Rank', 'Artist', 'Genres', 'Followers'],
			...artists.map((artist, index) => [
				index + 1,
				artist.name,
				artist.genres?.join('; ') || '',
				artist.followers?.total || 0,
			]),
		]
			.map((row) => row.join(','))
			.join('\n');

		const blob = new Blob([csvContent], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `spotify-top-artists-${timeRange}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};

	const displayedArtists = showAll ? artists : artists.slice(0, 10);
	const hasMoreArtists = artists.length > 10;

	return (
		<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
			<div className='flex items-center justify-between mb-6'>
				<h3 className='text-xl font-semibold text-gray-900'>Top Artists</h3>
				<div className='flex items-center space-x-3'>
					<button
						onClick={handleExport}
						disabled={loading === true || error !== undefined || artists.length === 0}
						className='px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
					>
						Export CSV
					</button>
					<span className='text-sm text-gray-500'>{getTimeRangeLabel(timeRange)}</span>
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

			{!loading && !error && artists.length === 0 && (
				<div className='text-center py-12'>
					<p className='text-gray-500'>No artists found for this time period.</p>
				</div>
			)}

			{!loading && !error && artists.length > 0 && (
				<div className='space-y-4'>
					{displayedArtists.map((artist, index) => (
						<div
							key={artist.id}
							className='flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors'
						>
							<div className='w-8 text-center'>
								<span className='text-sm font-medium text-gray-500'>#{index + 1}</span>
							</div>

							{artist.images?.[0] ? (
								<img
									src={artist.images[0].url}
									alt={artist.name}
									className='w-12 h-12 rounded-full object-cover'
								/>
							) : (
								<div className='w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center'>
									<UserIcon className='w-6 h-6 text-gray-400' />
								</div>
							)}

							<div className='flex-1 min-w-0 min-h-[4rem] flex flex-col justify-center'>
								<p className='text-sm font-medium text-gray-900 truncate'>{artist.name}</p>
								{artist.genres && artist.genres.length > 0 && (
									<p className='text-sm text-gray-500 truncate'>
										{artist.genres.slice(0, 2).join(', ')}
									</p>
								)}
								{artist.followers && (
									<p className='text-xs text-gray-400'>
										{artist.followers.total.toLocaleString()} followers
									</p>
								)}
							</div>

							<button
								onClick={() => handleOpenInSpotify(artist.id)}
								className='p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors cursor-pointer'
								title='Open in Spotify'
							>
								<SpotifyIcon className='w-5 h-5' />
							</button>
						</div>
					))}

					{hasMoreArtists && (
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
