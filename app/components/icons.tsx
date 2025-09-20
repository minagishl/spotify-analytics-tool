// Lucide icons from react-icons
import {
	LuMusic,
	LuExternalLink,
	LuUser,
	LuLogOut,
	LuCheck,
	LuX,
	LuLoader,
	LuTriangleAlert,
	LuClock,
	LuTrendingUp,
	LuActivity,
	LuPlay,
} from 'react-icons/lu';

// FontAwesome icons from react-icons
import { FaSpotify } from 'react-icons/fa';

interface IconProps {
	className?: string;
	size?: number;
}

// Music/Audio related icons
export function MusicIcon({ className = 'w-6 h-6', size }: IconProps) {
	return <LuMusic className={className} size={size} />;
}

export function PlayIcon({ className = 'w-6 h-6', size }: IconProps) {
	return <LuPlay className={className} size={size} />;
}

export function SpotifyIcon({ className = 'w-6 h-6', size }: IconProps) {
	return <FaSpotify className={className} size={size} />;
}

// Navigation and action icons
export function ExternalLinkIcon({ className = 'w-5 h-5', size }: IconProps) {
	return <LuExternalLink className={className} size={size} />;
}

export function UserIcon({ className = 'w-6 h-6', size }: IconProps) {
	return <LuUser className={className} size={size} />;
}

export function LogOutIcon({ className = 'w-4 h-4', size }: IconProps) {
	return <LuLogOut className={className} size={size} />;
}

// Status and feedback icons
export function CheckIcon({ className = 'w-8 h-8', size }: IconProps) {
	return <LuCheck className={className} size={size} />;
}

export function ErrorIcon({ className = 'w-12 h-12', size }: IconProps) {
	return <LuX className={className} size={size} />;
}

export function WarningIcon({ className = 'w-12 h-12', size }: IconProps) {
	return <LuTriangleAlert className={className} size={size} />;
}

export function LoadingIcon({ className = 'w-8 h-8', size }: IconProps) {
	return <LuLoader className={`${className} animate-spin`} size={size} />;
}

// Time and analytics icons
export function ClockIcon({ className = 'w-4 h-4', size }: IconProps) {
	return <LuClock className={className} size={size} />;
}

export function TrendingIcon({ className = 'w-5 h-5', size }: IconProps) {
	return <LuTrendingUp className={className} size={size} />;
}

export function ChartIcon({ className = 'w-5 h-5', size }: IconProps) {
	return <LuActivity className={className} size={size} />;
}
