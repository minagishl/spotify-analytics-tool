import type { SpotifyUser } from '~/lib/types/spotify';
import { SessionService } from '~/lib/services/session';
import { SpotifyIcon, LogOutIcon } from '~/components/icons';

interface DashboardHeaderProps {
	user: SpotifyUser;
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
	const handleLogout = () => {
		SessionService.clearSession();
		window.location.href = '/';
	};

	return (
		<header className='bg-white shadow-sm border-b border-gray-200'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex justify-between items-center py-4 sm:py-6'>
					<div className='flex items-center space-x-3 sm:space-x-4'>
						<div className='w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center aspect-square'>
							<SpotifyIcon className='w-6 h-6 sm:w-8 sm:h-8 text-white' />
						</div>
						<div>
							<h1 className='text-xl sm:text-2xl font-bold text-gray-900'>Spotify Analytics</h1>
							<p className='text-sm text-gray-500 hidden sm:block'>
								Welcome back, {user.display_name}
							</p>
						</div>
					</div>

					<div className='flex items-center space-x-2 sm:space-x-4'>
						<div className='flex items-center space-x-3'>
							{user.images?.[0] && (
								<img
									src={user.images[0].url}
									alt={user.display_name}
									className='w-8 h-8 sm:w-10 sm:h-10 rounded-full aspect-square'
								/>
							)}
							<div className='text-right hidden md:block'>
								<p className='text-sm font-medium text-gray-900'>{user.display_name}</p>
								<p className='text-xs text-gray-500'>{user.followers?.total || 0} followers</p>
							</div>
						</div>

						<button
							onClick={handleLogout}
							className='inline-flex items-center px-3 py-2 sm:px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
						>
							<LogOutIcon className='w-4 h-4 sm:mr-2' />
							<span className='hidden sm:inline'>Logout</span>
						</button>
					</div>
				</div>
			</div>
		</header>
	);
}
