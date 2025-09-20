interface LoadingSpinnerProps {
	size?: 'sm' | 'md' | 'lg';
	className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
	const sizeClasses = {
		sm: 'w-5 h-5',
		md: 'w-8 h-8',
		lg: 'w-12 h-12',
	};

	return (
		<div
			className={`inline-block animate-spin rounded-full border-4 border-gray-300 border-t-green-500 ${sizeClasses[size]} ${className}`}
		/>
	);
}
