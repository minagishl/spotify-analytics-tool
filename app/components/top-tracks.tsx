import { useEffect, useState } from 'react';
import type { TimeRange, SpotifyTrack } from '~/lib/types/spotify';
import { SpotifyApiService } from '~/lib/services/spotify-api';
import {
	getSpotifyTrackUrl,
	openInSpotify,
	formatDuration,
	getTimeRangeLabel,
} from '~/lib/utils/spotify-urls';
import { LoadingSpinner } from '~/components/loading-spinner';
import { SpotifyIcon, WarningIcon } from '~/components/icons';

interface TopTracksProps {
	accessToken: string;
	timeRange: TimeRange;
}

export function TopTracks({ accessToken, timeRange }: TopTracksProps) {
	const [tracks, setTracks] = useState<SpotifyTrack[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>('');
	const [showAll, setShowAll] = useState(false);

	useEffect(() => {
		const fetchTopTracks = async () => {
			try {
				setLoading(true);
				setError('');

				const apiService = new SpotifyApiService(accessToken);
				const response = await apiService.getTopTracks(timeRange, 50);
				setTracks(response.items);
			} catch (err) {
				console.error('Failed to fetch top tracks:', err);
				setError(err instanceof Error ? err.message : 'Failed to load top tracks');
			} finally {
				setLoading(false);
			}
		};

		fetchTopTracks();
		setShowAll(false); // Reset show all when timeRange changes
	}, [accessToken, timeRange]);

	const handleOpenInSpotify = (trackId: string) => {
		openInSpotify(getSpotifyTrackUrl(trackId));
	};

	const handleToggleShowAll = () => {
		setShowAll((prev) => !prev);
	};

	const handleExport = () => {
		const csvContent = [
			['Rank', 'Track', 'Artist', 'Album', 'Duration'],
			...tracks.map((track, index) => [
				index + 1,
				track.name,
				track.artists.map((artist) => artist.name).join('; '),
				track.album.name,
				formatDuration(track.duration_ms),
			]),
		]
			.map((row) => row.join(','))
			.join('\n');

		const blob = new Blob([csvContent], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `spotify-top-tracks-${timeRange}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};

	const displayedTracks = showAll ? tracks : tracks.slice(0, 10);
	const hasMoreTracks = tracks.length > 10;

	return (
		<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
			<div className='flex items-center justify-between mb-6'>
				<h3 className='text-xl font-semibold text-gray-900'>Top Tracks</h3>
				<div className='flex items-center space-x-3'>
					<button
						onClick={handleExport}
						disabled={loading === true || error !== undefined || tracks.length === 0}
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

			{!loading && !error && tracks.length === 0 && (
				<div className='text-center py-12'>
					<p className='text-gray-500'>No tracks found for this time period.</p>
				</div>
			)}

			{!loading && !error && tracks.length > 0 && (
				<div className='space-y-4'>
					{displayedTracks.map((track, index) => (
						<div
							key={track.id}
							className='flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors'
						>
							<div className='w-8 text-center'>
								<span className='text-sm font-medium text-gray-500'>#{index + 1}</span>
							</div>

							{track.album.images[0] ? (
								<img
									src={track.album.images[0].url}
									alt={track.album.name}
									className='w-12 h-12 rounded-md object-cover'
								/>
							) : (
								<div className='w-12 h-12 rounded-md bg-gray-200 flex items-center justify-center'>
									<span className='text-xs text-gray-400'>No Image</span>
								</div>
							)}

							<div className='flex-1 min-w-0 min-h-[4rem] flex flex-col justify-center'>
								<p className='text-sm font-medium text-gray-900 truncate'>{track.name}</p>
								<p className='text-sm text-gray-500 truncate'>
									{track.artists.map((artist) => artist.name).join(', ')}
								</p>
								<p className='text-xs text-gray-400 truncate'>
									{track.album.name} • {formatDuration(track.duration_ms)}
								</p>
							</div>

							<button
								onClick={() => handleOpenInSpotify(track.id)}
								className='p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors cursor-pointer'
								title='Open in Spotify'
							>
								<SpotifyIcon className='w-5 h-5' />
							</button>
						</div>
					))}

					{hasMoreTracks && (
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
