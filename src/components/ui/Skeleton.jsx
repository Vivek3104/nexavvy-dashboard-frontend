'use client';

export default function Skeleton({ className = '', ...props }) {
    return (
        <div
            className={`animate-pulse bg-nexavvy-dark-secondary rounded-lg ${className}`}
            {...props}
        />
    );
}
