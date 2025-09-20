export function getSpotifyTrackUrl(trackId: string): string {
	return `https://open.spotify.com/track/${trackId}`;
}

export function getSpotifyArtistUrl(artistId: string): string {
	return `https://open.spotify.com/artist/${artistId}`;
}

export function getSpotifyAlbumUrl(albumId: string): string {
	return `https://open.spotify.com/album/${albumId}`;
}

export function openInSpotify(url: string): void {
	window.open(url, '_blank', 'noopener,noreferrer');
}

export function formatDuration(durationMs: number): string {
	const minutes = Math.floor(durationMs / 60000);
	const seconds = Math.floor((durationMs % 60000) / 1000);
	return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function formatPlayedAt(playedAt: string): string {
	const date = new Date(playedAt);
	const now = new Date();
	const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

	if (diffInHours < 1) {
		const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
		return `${diffInMinutes} minutes ago`;
	} else if (diffInHours < 24) {
		return `${diffInHours} hours ago`;
	} else {
		const diffInDays = Math.floor(diffInHours / 24);
		return `${diffInDays} days ago`;
	}
}

export function getTimeRangeLabel(timeRange: 'short_term' | 'medium_term' | 'long_term'): string {
	switch (timeRange) {
		case 'short_term':
			return 'Last 4 weeks';
		case 'medium_term':
			return 'Last 6 months';
		case 'long_term':
			return 'Last 12 months';
		default:
			return 'Unknown';
	}
}
