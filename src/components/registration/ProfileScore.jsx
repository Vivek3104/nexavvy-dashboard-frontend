'use client';

export default function ProfileScore({ score = 0 }) {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const getColor = () => {
        if (score >= 80) return '#5FD068'; // Green
        if (score >= 50) return '#17D4D4'; // Cyan
        return '#FFA500'; // Orange
    };

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-32 h-32">
                <svg className="transform -rotate-90 w-32 h-32">
                    {/* Background circle */}
                    <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-nexavvy-dark-secondary"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke={getColor()}
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>
                {/* Score text */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <p className="text-3xl font-bold" style={{ color: getColor() }}>
                            {score}%
                        </p>
                        <p className="text-xs text-gray-400">Complete</p>
                    </div>
                </div>
            </div>
            <p className="text-sm text-gray-400 mt-3">Profile Score</p>
        </div>
    );
}
