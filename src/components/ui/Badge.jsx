import { LeadStatusColors, LeadStatusLabels } from '@/types/lead';

export default function Badge({
    status,
    children,
    className = '',
    ...props
}) {
    // If status is provided, use predefined colors
    const statusColor = status ? LeadStatusColors[status] : 'bg-gray-500';
    const label = status ? LeadStatusLabels[status] : children;

    return (
        <span
            className={`
        inline-flex items-center 
        px-3 py-1 
        rounded-full 
        text-xs font-semibold 
        text-white
        ${statusColor}
        ${className}
      `}
            {...props}
        >
            {label || children}
        </span>
    );
}
