import { useEffect, useState } from 'react';
import type { TimeRange, SpotifyUser } from '~/lib/types/spotify';
import { SessionService } from '~/lib/services/session';
import { DashboardHeader } from '~/components/dashboard-header';
import { TimeRangeSelector } from '~/components/time-range-selector';
import { TopTracks } from '~/components/top-tracks';
import { TopArtists } from '~/components/top-artists';
import { TopGenres } from '~/components/top-genres';
import { RecentlyPlayed } from '~/components/recently-played';

export function meta() {
	return [
		{ title: 'Dashboard - Spotify Analytics' },
		{ name: 'description', content: 'Your Spotify listening analytics dashboard.' },
	];
}

export default function Dashboard() {
	const [timeRange, setTimeRange] = useState<TimeRange>('medium_term');
	const [user, setUser] = useState<SpotifyUser | null>(null);
	const [accessToken, setAccessToken] = useState<string>('');

	useEffect(() => {
		const session = SessionService.getSession();
		if (!session) {
			window.location.href = '/';
			return;
		}

		setUser(session.user);
		setAccessToken(session.tokens.access_token);
	}, []);

	if (!user || !accessToken) {
		return (
			<div className='min-h-screen bg-gray-50 flex items-center justify-center'>
				<div className='text-center'>
					<div className='animate-spin w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4'></div>
					<p className='text-gray-600'>Loading your dashboard...</p>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-gray-50'>
			<DashboardHeader user={user} />

			<main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
				<div className='flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8'>
					<div>
						<h2 className='text-3xl font-bold text-gray-900 mb-2'>Your Music Analytics</h2>
						<p className='text-gray-600'>Discover insights about your Spotify listening habits</p>
					</div>
					<TimeRangeSelector
						selectedTimeRange={timeRange}
						onTimeRangeChange={setTimeRange}
						className='mt-4 lg:mt-0'
					/>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8'>
					<TopTracks accessToken={accessToken} timeRange={timeRange} />
					<TopArtists accessToken={accessToken} timeRange={timeRange} />
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					<TopGenres accessToken={accessToken} />
					<RecentlyPlayed accessToken={accessToken} />
				</div>
			</main>
		</div>
	);
}
