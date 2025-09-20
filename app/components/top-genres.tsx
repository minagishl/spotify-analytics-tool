import { useEffect, useState } from 'react';
import { SpotifyApiService } from '~/lib/services/spotify-api';
import { LoadingSpinner } from '~/components/loading-spinner';
import { WarningIcon } from '~/components/icons';
import {
	LuGuitar,
	LuMic,
	LuPiano,
	LuMusic,
	LuHeadphones,
	LuCrown,
	LuFlame,
	LuMusic2,
} from 'react-icons/lu';

interface TopGenresProps {
	accessToken: string;
}

interface Genre {
	genre: string;
	count: number;
}

export function TopGenres({ accessToken }: TopGenresProps) {
	const [genres, setGenres] = useState<Genre[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>('');

	useEffect(() => {
		const fetchTopGenres = async () => {
			try {
				setLoading(true);
				setError('');

				const apiService = new SpotifyApiService(accessToken);
				const genreData = await apiService.getTopGenres('short_term');
				setGenres(genreData);
			} catch (err) {
				console.error('Failed to fetch top genres:', err);
				setError(err instanceof Error ? err.message : 'Failed to load top genres');
			} finally {
				setLoading(false);
			}
		};

		fetchTopGenres();
	}, [accessToken]);

	const iconClasses = 'w-4 h-4 text-green-600';

	const getGenreIcon = (genre: string) => {
		const lowerGenre = genre.toLowerCase();
		if (lowerGenre.includes('rock')) return <LuGuitar className={iconClasses} />;
		if (lowerGenre.includes('pop')) return <LuMic className={iconClasses} />;
		if (lowerGenre.includes('jazz')) return <LuPiano className={iconClasses} />;
		if (lowerGenre.includes('classical')) return <LuPiano className={iconClasses} />;
		if (lowerGenre.includes('electronic') || lowerGenre.includes('edm'))
			return <LuHeadphones className={iconClasses} />;
		if (lowerGenre.includes('hip hop') || lowerGenre.includes('rap'))
			return <LuMic className={iconClasses} />;
		if (lowerGenre.includes('country')) return <LuCrown className={iconClasses} />;
		if (lowerGenre.includes('folk')) return <LuMusic2 className={iconClasses} />;
		if (lowerGenre.includes('metal')) return <LuFlame className={iconClasses} />;
		if (lowerGenre.includes('blues')) return <LuMusic className={iconClasses} />;
		return <LuMusic className={iconClasses} />;
	};

	const capitalizeGenre = (genre: string): string => {
		return genre
			.split(' ')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ');
	};

	const handleExport = () => {
		const csvContent = [
			['Rank', 'Genre', 'Artist Count'],
			...genres.map((genre, index) => [index + 1, genre.genre, genre.count]),
		]
			.map((row) => row.join(','))
			.join('\n');

		const blob = new Blob([csvContent], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'spotify-top-genres.csv';
		a.click();
		URL.revokeObjectURL(url);
	};

	return (
		<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
			<div className='flex items-center justify-between mb-6'>
				<h3 className='text-xl font-semibold text-gray-900'>Top Genres</h3>
				<div className='flex items-center space-x-3'>
					<button
						onClick={handleExport}
						disabled={loading === true || error !== undefined || genres.length === 0}
						className='px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
					>
						Export CSV
					</button>
					<span className='text-sm text-gray-500'>Last 4 weeks</span>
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

			{!loading && !error && genres.length === 0 && (
				<div className='text-center py-12'>
					<p className='text-gray-500'>No genre data available.</p>
				</div>
			)}

			{!loading && !error && genres.length > 0 && (
				<div className='space-y-3'>
					{genres.map((genre) => {
						const maxCount = genres[0]?.count || 1;
						const percentage = (genre.count / maxCount) * 100;

						return (
							<div key={genre.genre} className='flex items-center space-x-3'>
								<div className='w-6 flex justify-center'>{getGenreIcon(genre.genre)}</div>

								<div className='flex-1'>
									<div className='flex items-center justify-between mb-1'>
										<span className='text-sm font-medium text-gray-900'>
											{capitalizeGenre(genre.genre)}
										</span>
										<span className='text-xs text-gray-500'>
											{genre.count} artist{genre.count !== 1 ? 's' : ''}
										</span>
									</div>

									<div className='w-full bg-gray-200 rounded-full h-2'>
										<div
											className='bg-green-600 h-2 rounded-full transition-all duration-300'
											style={{ width: `${percentage}%` }}
										/>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
}
