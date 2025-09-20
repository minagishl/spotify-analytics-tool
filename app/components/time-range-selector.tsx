import type { TimeRange } from '~/lib/types/spotify';
import { getTimeRangeLabel } from '~/lib/utils/spotify-urls';

interface TimeRangeSelectorProps {
	selectedTimeRange: TimeRange;
	onTimeRangeChange: (timeRange: TimeRange) => void;
	className?: string;
}

export function TimeRangeSelector({
	selectedTimeRange,
	onTimeRangeChange,
	className = '',
}: TimeRangeSelectorProps) {
	const timeRanges: TimeRange[] = ['short_term', 'medium_term', 'long_term'];

	return (
		<div className={`flex space-x-2 ${className}`}>
			{timeRanges.map((timeRange) => (
				<button
					key={timeRange}
					onClick={() => onTimeRangeChange(timeRange)}
					className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
						selectedTimeRange === timeRange
							? 'bg-green-500 text-white'
							: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
					}`}
				>
					{getTimeRangeLabel(timeRange)}
				</button>
			))}
		</div>
	);
}
